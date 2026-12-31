"""dist/index.html: one card per subject, built from the PDFs in dist/ and the files of site/.

The page is assembled from site/template.html, whose {{placeholders}} receive the cards, the
CSS (site/css/) and the JavaScript (site/js/), all inlined so the page stays a single file.
"""

import html
import json
import re
import shutil
import subprocess
from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime

from . import config
from .config import SITE
from .latex import course_weeks
from .log import err, ok
from .previews import preview
from .quiz import build_quizzes
from .search import pages, write_search

def site_file(rel):
    """Text of a file of site/, on its own lines when inlined into the page."""
    return "\n" + (SITE / rel).read_text(encoding="utf-8")

def site_bundle(kind):
    """All the "css" files listed in site/manifest.json, in that order, as one text.

    The order matters: CSS rules later in the list win over earlier ones of the same weight.
    """
    files = json.loads((SITE / "manifest.json").read_text(encoding="utf-8"))[kind]
    return "".join(site_file(rel) for rel in files)

def expand_inset(css):
    """inset: as top / right / bottom / left, which every browser knows.

    inset is the shorthand the screens use for their full-screen layers, but browsers built on
    Chromium before 87 (Safari before 14.1) ignore it: those layers then lose their place.
    """
    def longhands(m):
        v = m[2].split()
        top, right, bottom, left = (v * 4)[:4] if len(v) == 1 else (v[0], v[1], v[0], v[1]) if len(v) == 2 \
            else (v[0], v[1], v[2], v[1]) if len(v) == 3 else v
        return f"{m[1]}top:{top};right:{right};bottom:{bottom};left:{left}"
    return re.sub(r"([{;\s])inset:([^;}!]+)", longhands, css)

def site_scripts():
    """The "js" files listed in site/manifest.json, in that order, each in its own <script>.

    Classic scripts share one global scope, so a file can still use what an earlier one defines
    (const, let, functions). But each file is parsed and run on its own: a file that a browser
    cannot run (a syntax it does not know, an API it lacks) stops alone, and the search, the
    theme and the view switch (ui.js, first) keep working.
    """
    files = json.loads((SITE / "manifest.json").read_text(encoding="utf-8"))["js"]
    return "".join(f"<script>{site_file(rel)}</script>" for rel in files)

def label(p, root):
    """Display name of a PDF: "Course notes", "Week 03", or the file name with spaces."""
    if p.relative_to(root).as_posix() in config.P.kinds:
        return config.P.kinds[p.relative_to(root).as_posix()]
    m = config.P.weekly(p)
    if m:
        return f"Week {m[1]}{m[2]}"
    return p.stem.replace("_", " ")

def sources(subject, p, root):
    """Files a built PDF comes from: its .tex and the files it inputs, or the PDF itself.

    p is the PDF in dist/<subject>/, root is dist/<subject>/. The inputs are found with a
    simple regex on \\input{...} / \\include{...} (one level, enough for swent/course.tex).
    A week built from chapters of course.tex (swent) comes from those chapters.
    """
    src = config.P.root / subject / p.relative_to(root)
    tex = src.with_suffix(".tex")
    if not tex.exists():
        m = config.P.weekly(p)
        parts = course_weeks(config.P.root / subject).get(int(m[1]), []) if m else []
        return [(config.P.root / subject / i).with_suffix(".tex") for i in parts] or [src]
    inputs = re.findall(r"\\(?:input|include)\{([^}]+)\}", tex.read_text(encoding="utf-8", errors="replace"))
    return [tex] + [(tex.parent / i).with_suffix(".tex") for i in inputs]

def updated(subject, p, root):
    """Date of the last commit touching the sources (file mtime if never committed).

    Build time would be useless here: on CI every file is fresh, so every PDF would look new.
    This needs the full git history, hence fetch-depth: 0 in the Pages workflow.
    """
    files = [f for f in sources(subject, p, root) if f.exists()]
    out = subprocess.run(
        ["git", "log", "-1", "--format=%ct", "--", *map(str, files)],
        cwd=config.P.root, capture_output=True, text=True,
    ).stdout.strip()
    return datetime.fromtimestamp(int(out)) if out else datetime.fromtimestamp(p.stat().st_mtime)

def is_new(when):
    """True for documents changed less than settings["new_days"] days ago (they get the "New" badge)."""
    return (datetime.now() - when).days < config.P.settings["new_days"]

def link(subject, p, root, when, shot=None, text=None, solo=False):
    """One <li> line: document name (+ "New" badge) on the left, pages, size and date on the right.

    It also carries the first-page thumbnail (or a "PDF" placeholder), only shown in the
    Previews view; the pages, size and date are repeated in the tooltip for that view.
    Documents open in a new tab, so the index stays open next to them. solo: the document has a
    row of its own (the course notes, the cheat sheet, the only document of a section), shown on a
    whole row in the Previews view instead of a small thumbnail next to an empty row.
    """
    rel = p.relative_to(root).as_posix()
    badge = '<span class="new">New</span>' if is_new(when) else ""
    count = f"{len(text)} page{'s' if len(text) > 1 else ''} · " if text else ""  # text: its pages (search.py)
    meta = f"{count}{p.stat().st_size / 1e6:.1f} MB · {when:%d %b %Y}"
    # The date is a <time> that ui.js turns into "Today" / "Yesterday" in the visitor's own
    # day: the page is only rebuilt once a day, so the build cannot know what "today" is.
    shown = meta.replace(f"{when:%d %b %Y}", f'<time data-ts="{int(when.timestamp())}">{when:%d %b %Y}</time>')
    cls = ' class="solo"' if solo else ""
    thumb = (
        f'<img class="thumb" src="{subject}/{html.escape(shot.relative_to(root).as_posix())}" alt="" loading="lazy">'
        if shot else '<span class="thumb none">PDF</span>'
    )
    return (
        f'<li{cls}><a class="doc" href="{subject}/{html.escape(rel)}" target="_blank" rel="noopener" title="{meta}">{thumb}<span>{html.escape(label(p, root))}{badge}</span>'
        f'<small>{shown}</small></a></li>'
    )

def fold(subject, pdfs, root, when, shots, texts, noun, grouped=True, extra=""):
    """Collapsible list of PDFs, with folder headings when grouped.

    The summary reads "<n> <noun>(s)", e.g. "4 weekly notes", followed by a "<k> new" badge
    when it hides new documents, and by `extra` (HTML, used for the progress bar).
    Returns "" when there is nothing to list, so the section is simply left out.
    """
    if not pdfs:
        return ""
    items, group = [], None
    for p in pdfs:
        folder = p.relative_to(root).parent.as_posix()
        if grouped and folder != "." and folder != group:
            items.append(f'<li class="group">{html.escape(folder)}</li>')
        group = folder
        items.append(link(subject, p, root, when[p], shots[p], texts[p], solo=len(pdfs) == 1))
    n = len(pdfs)
    # The list is folded, so say on the summary when something new is inside
    fresh = sum(is_new(when[p]) for p in pdfs)
    badge = f'<span class="new">{fresh} new</span>' if fresh else ""
    return (
        f'<li class="fold"><details><summary>{n} {noun}{"s" if n > 1 else ""}{badge}{extra}</summary>'
        f'<ul class="links">{"".join(items)}</ul></details></li>'
    )

def quiz_link(subject, n):
    """The Quiz button of a subject that has a quiz (quiz.py): a link to #quiz/<id>, which
    site/js/quizview.js opens as a view in the page, in place of the cards."""
    sid, name = html.escape(subject["id"]), html.escape(subject["name"])
    return (
        f'<li class="quiz"><a class="quizlink" href="#quiz/{sid}" data-quiz="{sid}" data-title="{name}">'
        f'<span>Quiz</span><small>{n} question{"s" if n > 1 else ""}</small></a></li>'
    )

def progress(weeks, subject):
    """Bar showing the latest weekly note against the length of the semester.

    Progress is the highest week number published (week/04.pdf -> 4/14), not the number of files,
    so a missing week does not shift the bar. Capped at 100%.
    """
    if not weeks:
        return ""
    total = subject.get("weeks", config.P.settings["semester_weeks"])
    last = max(int(config.P.weekly(p)[1]) for p in weeks)
    pct = min(100, round(100 * last / total))
    return (
        f'<span class="progress" title="Week {last} of {total}">'
        f'<span class="bar"><span style="width:{pct}%"></span></span>{last}/{total}</span>'
    )

def natural(p):
    """Sort key that orders numbers by value: week2 before week10, 1.6 before 2.4."""
    return [int(t) if t.isdigit() else t.lower() for t in re.split(r"(\d+)", p.as_posix())]

MONTHS = ("january", "february", "march", "april", "may", "june", "july", "august", "september",
          "october", "november", "december")

def exam_day(subject):
    """Day of a subject's exam, from the first "18 January 2027" of its "exam" text (None without one)."""
    m = re.search(rf"\b(\d{{1,2}}) ({'|'.join(MONTHS)}) (\d{{4}})\b", subject.get("exam", ""), re.I)
    if not m:
        return None
    try:
        return date(int(m[3]), MONTHS.index(m[2].lower()) + 1, int(m[1]))
    except ValueError:  # 31 February
        err(f"{subject['id']}: no such day as {m[0]} (exam in subjects.json)")
        return None

def by_exam(subjects, today):
    """The subjects as the page shows them: the next exam first, then the exams that have passed (the
    oldest last), then those without an exam date, in the order of subjects.json.

    An exam has passed from the day after it: the daily build moves its card down.
    """
    days = [(s, exam_day(s)) for s in subjects]
    coming = sorted((x for x in days if x[1] and x[1] >= today), key=lambda x: x[1])
    passed = sorted((x for x in days if x[1] and x[1] < today), key=lambda x: x[1], reverse=True)
    return [s for s, _ in coming + passed] + [s for s, day in days if day is None]

def build_index():
    """Write dist/index.html from whatever PDFs are in dist/ (subjects without any are hidden)."""
    cards, search = [], {}
    palette = config.P.settings["palette"]
    quizzes = build_quizzes()  # {subject id: questions}: those get a Quiz button
    # The colour of a card follows its place in subjects.json, so it stays the same when the cards move
    colors = {s["id"]: s.get("color", palette[i % len(palette)]) for i, s in enumerate(config.P.subjects)}
    for s in by_exam(config.P.subjects, date.today()):
        root = config.P.dist / s["id"]
        pdfs = list(root.rglob("*.pdf")) if root.is_dir() else []
        if not pdfs:
            continue
        when = {p: updated(s["id"], p, root) for p in pdfs}  # one git call per PDF, done once
        with ThreadPoolExecutor(4) as pool:  # poppler does the work, in processes of its own
            shots = dict(zip(pdfs, pool.map(preview, pdfs)))  # first-page previews (None if unavailable)
            texts = dict(zip(pdfs, pool.map(pages, pdfs)))    # text of each page (None if unavailable)
        search.update((f"{s['id']}/{p.relative_to(root).as_posix()}", t) for p, t in texts.items())
        # The course notes and the cheat sheet stay visible on the card, everything else goes in the
        # collapsible sections
        main = [p for p in (root / "course.pdf", root / "cheatsheet.pdf") if p in pdfs]
        rest = sorted(
            (p for p in pdfs if p not in main),
            key=lambda p: (
                len(p.relative_to(root).parts) > 1,          # top-level files first
                config.P.order.index(p.name) if p.parent == root and p.name in config.P.order else len(config.P.order),
                natural(p.relative_to(root)),
            ),
        )
        # Weekly notes are recognised by their name (files in a week/ folder)
        weeks = [p for p in rest if config.P.weekly(p)]
        others = [p for p in rest if p not in weeks]
        links = "".join(link(s["id"], p, root, when[p], shots[p], texts[p], solo=True) for p in main)
        links += quiz_link(s, quizzes[s["id"]]) if s["id"] in quizzes else ""  # right after them
        links += fold(s["id"], weeks, root, when, shots, texts, "weekly note", grouped=False, extra=progress(weeks, s))
        links += fold(s["id"], others, root, when, shots, texts, "more document")
        exam = f'<p class="exam">Exam: {html.escape(s["exam"])}</p>' if s.get("exam") else ""
        # --c = accent colour of the card, from subjects.json or the palette;
        # order = position among the cards, used when the two columns collapse into one (CSS .grid)
        cards.append(
            f'<section style="--c:{colors[s["id"]]};order:{len(cards)}"><span class="code">{s["id"]}</span>'
            f'<h2>{html.escape(s["name"])}</h2>{exam}<ul class="links">{links}</ul></section>'
        )
    page = (SITE / "template.html").read_text(encoding="utf-8").rstrip("\n")
    for key, value in {
        "head_js": site_file("js/head.js"),      # runs in <head>: saved theme / view before the first paint
        "css": expand_inset(site_bundle("css")), # site/css/*, in manifest order
        "cards_left": "".join(cards[0::2]),
        "cards_right": "".join(cards[1::2]),
        "generated": f"{datetime.now():%Y-%m-%d %H:%M}",
        "quiz_v": f"{datetime.now():%Y%m%d%H%M%S}",  # quizview.js asks for quiz.js?v=...: a new build, a new file
        "title": html.escape(config.P.settings["title"]),
        "short": html.escape(config.P.settings["short"]),
        "music": html.escape(config.P.music),     # read by screens.js: where the music files are
        "subtitle": html.escape(config.P.settings["subtitle"]),
        "js": site_scripts(),                    # site/js/*, at the end of <body>, once every element exists
    }.items():
        page = page.replace("{{" + key + "}}", value)
    dist = config.P.dist
    dist.mkdir(exist_ok=True)
    # Images (site/img/) and sound effects (site/audio/) are the only files of the engine the page
    # loads besides itself: too heavy to inline. The music stays in notes-musics ("music" setting)
    # duel/ is the samurai's fight, a page of its own opened in a frame (js/skduel.js)
    for folder in ("img", "audio", "duel"):
        if (SITE / folder).is_dir():
            shutil.copytree(SITE / folder, dist / folder, dirs_exist_ok=True)
    (dist / "index.html").write_text(page, encoding="utf-8")
    ok("dist/index.html")
    write_search(search)
    check_script()
    check_compat()

# Syntax and APIs that some phones still lack: browsers built on an older Chromium (Samsung
# Internet, makers' browsers, old Android WebViews) or older Safari. The page aims at Chromium 73
# / Safari 12.1 (2019): one of these in a site/js file stops that file there.
TOO_NEW = {
    r"\?\.(?=[A-Za-z_$\[(])": "optional chaining ?. (Chromium 80)",
    r"\?\?": "nullish ?? (Chromium 80)",
    r"(\|\||&&|\?\?)=": "logical assignment (Chromium 85)",
    r"\.at\(": "Array/String .at() (Chromium 92)",
    r"\breplaceChildren\b": "replaceChildren (Chromium 86)",
    r"\broundRect\b": "roundRect (Chromium 99)",
    r"\breplaceAll\b": "replaceAll (Chromium 85)",
    r"\bstructuredClone\b": "structuredClone (Chromium 98)",
    r"\bObject\.hasOwn\b": "Object.hasOwn (Chromium 93)",
    r"\bfindLast(Index)?\b": "findLast (Chromium 97)",
    r"\bstatic\s*\{": "class static block (Chromium 94)",
    r"\bthis\.#|^\s*#\w+\s*[=;]": "private class field (Chromium 74)",
}

def check_compat():
    """Warn about syntax or APIs in site/js that older phone browsers do not know (TOO_NEW).

    Comments are left out (a // after a space or at the start of a line, so URLs stay). Only a
    warning: the page is written, but that file will not run on those browsers.
    """
    files = json.loads((SITE / "manifest.json").read_text(encoding="utf-8"))["js"] + ["js/head.js", "duel/duel.js"]
    found = []
    for rel in files:
        for n, line in enumerate((SITE / rel).read_text(encoding="utf-8").splitlines(), 1):
            code = re.sub(r"(^|\s)//.*$", "", line)
            found += [f"site/{rel}, line {n}: {what}" for pattern, what in TOO_NEW.items() if re.search(pattern, code)]
    if not found:
        ok("page JavaScript: runs on older phone browsers too")
        return
    err("page JavaScript: too new for some phone browsers (that file stops there):")
    for line in found[:10]:
        print(f"       {line}")

def check_script():
    """Check the syntax of the page's JavaScript with node, when node is installed.

    A typo stops a whole site/js file (each is its own <script>), and the files after it that use
    it; this catches it at build time instead of in the browser. Only a warning: the page is written.
    """
    node = shutil.which("node")
    if not node:
        return
    files = json.loads((SITE / "manifest.json").read_text(encoding="utf-8"))["js"]
    texts = [(rel, (SITE / rel).read_text(encoding="utf-8")) for rel in files]
    bundle = config.P.dist / ".page-check.js"
    bundle.write_text("".join(text for _, text in texts), encoding="utf-8")
    proc = subprocess.run([node, "--check", str(bundle)], capture_output=True, text=True)
    bundle.unlink()
    if proc.returncode == 0:
        ok("page JavaScript: syntax OK")
        return
    err("page JavaScript: syntax error (the page is broken until it is fixed)")
    # node reports a line of the bundle: find which site/js file and line it is
    m = re.search(r":(\d+)\s*$", proc.stderr.strip().splitlines()[0])
    if m:
        line = int(m[1])
        for rel, text in texts:
            n = text.count("\n")
            if line <= n:
                print(f"       in site/{rel}, line {line}")
                break
            line -= n
    for line in proc.stderr.strip().splitlines()[1:6]:
        print(f"       {line}")
