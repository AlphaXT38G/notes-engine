"""Check that GitHub Pages really serves the files it was given: no file may come back empty.

    python tools/check_live.py URL ARTIFACT.tar [--wait SECONDS] [--tries N]

GitHub Pages keeps several copies of a site, and the URL decides which copy answers. It happened
(December 2026) that one copy had every file at 0 bytes after a deployment marked successful: one
PDF in three failed to open ("200 OK", empty body), and so did the home page. So each file is
asked for at its address and at a few other spellings of it (one letter percent-encoded: the same
file, but often another copy).

Only empty answers count. A wrong size can be the previous version, still served for a few
minutes. The copies are filled minutes after the deployment, hence --wait before each try.
Exit code: 0 all good, 1 empty files on the last try, 2 nothing could be checked.
Standard library only: the deploy job runs it without installing the engine.
"""

import argparse
import sys
import tarfile
import time
import urllib.error
import urllib.parse
import urllib.request
from collections import Counter
from concurrent.futures import ThreadPoolExecutor

SPELLINGS = 4  # addresses tried per file: the normal one, then one letter percent-encoded


def files(tar):
    """Paths of the non-empty files of the artifact, relative to the site's root."""
    with tarfile.open(tar) as t:
        return sorted(m.name.removeprefix("./") for m in t if m.isfile() and m.size)


def spellings(path, n):
    """The address of a file, then others that name the same file, not the same ones on each try n.

    The CDN keeps an answer 10 minutes and ignores the query (?x=1): only a new spelling is sure
    to reach GitHub's copies again.
    """
    letters = [i for i, c in enumerate(path) if c.isascii() and c.isalpha()]
    start = (n - 1) * (SPELLINGS - 1) % len(letters) if letters else 0
    letters = (letters[start:] + letters[:start])[:SPELLINGS - 1]
    yield urllib.parse.quote(path)
    for i in letters:
        yield f"{urllib.parse.quote(path[:i])}%{ord(path[i]):02X}{urllib.parse.quote(path[i + 1:])}"


def ask(url):
    """(size, copy) of an answer, the copy being told by its date; size None if there is no answer."""
    request = urllib.request.Request(url, method="HEAD", headers={"User-Agent": "notes-engine"})
    try:
        with urllib.request.urlopen(request, timeout=30) as r:
            size = r.headers["Content-Length"]
            return (None if size is None else int(size)), r.headers["Last-Modified"]
    except (urllib.error.URLError, OSError):
        return None, None


def check(base, paths, n):
    """Ask for every file once. Returns (answers, empty answers, files concerned)."""
    asked = [("", "")] + [(p, s) for p in paths for s in spellings(p, n)]  # "": the home page as people type it
    with ThreadPoolExecutor(16) as pool:
        got = list(pool.map(lambda a: ask(base + a[1]), asked))
    answers = [(path, size, copy) for (path, _), (size, copy) in zip(asked, got) if size is not None]
    empty = [path or "(home page)" for path, size, _ in answers if size == 0]
    for copy, n in sorted(Counter(str(copy) for _, _, copy in answers).items()):
        print(f"  {n} answers dated {copy}")
    return len(answers), len(empty), sorted(set(empty))


def main(argv=None):
    ap = argparse.ArgumentParser(description="Check that GitHub Pages serves no empty file.")
    ap.add_argument("url")
    ap.add_argument("tar")
    ap.add_argument("--wait", type=int, default=0, help="seconds to wait before each try")
    ap.add_argument("--tries", type=int, default=1)
    args = ap.parse_args(argv)

    base = args.url.rstrip("/") + "/"
    paths = files(args.tar)
    code = 2
    for n in range(1, args.tries + 1):
        time.sleep(args.wait)
        total, bad, names = check(base, paths, n)
        # ::notice and ::warning show on the run's page, without opening the log
        if not total:
            print(f"::warning::Try {n}: the site did not answer")
            code = 2
            continue
        if not bad:
            print(f"::notice::{len(paths)} files checked, {total} answers, none empty")
            return 0
        print(f"::warning::Try {n}: {bad} empty answers of {total}, {len(names)} files concerned ({', '.join(names[:5])}...)")
        code = 1
    return code


if __name__ == "__main__":
    sys.exit(main())
