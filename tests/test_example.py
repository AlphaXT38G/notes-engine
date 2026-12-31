"""Smoke tests: the engine builds the example notes repository (needs latexmk) and reads its settings."""

import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import unittest
from datetime import date
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(HERE))

from notes_engine import config  # noqa: E402

MUSICS = HERE.parent / "notes-musics"  # the music repository, when it sits next to the engine


class SettingsTest(unittest.TestCase):
    def test_site_json_overrides_defaults(self):
        p = config.load(HERE / "example")
        self.assertEqual(p.settings["title"], "Demo notes")
        self.assertEqual(p.settings["new_days"], config.DEFAULTS["new_days"])  # not overridden

    def test_unknown_setting_is_refused(self):
        with tempfile.TemporaryDirectory() as d:
            (Path(d) / "subjects.json").write_text("[]")
            (Path(d) / "site.json").write_text(json.dumps({"titel": "typo"}))
            with self.assertRaises(SystemExit):
                config.load(d)

    def test_music_defaults_to_notes_musics(self):
        p = config.load(HERE / "example")
        self.assertEqual(p.music, "https://alphaxt38g.github.io/notes-musics/")

    def test_notes_music_overrides_the_setting(self):
        old = os.environ.get("NOTES_MUSIC")
        os.environ["NOTES_MUSIC"] = "http://localhost:8766"  # no trailing slash: one is added
        try:
            self.assertEqual(config.load(HERE / "example").music, "http://localhost:8766/")
        finally:
            if old is None:
                del os.environ["NOTES_MUSIC"]
            else:
                os.environ["NOTES_MUSIC"] = old

    def test_missing_subjects_is_refused(self):
        with tempfile.TemporaryDirectory() as d:
            with self.assertRaises(SystemExit):
                config.load(d)


class MusicTest(unittest.TestCase):
    """The music is named by its path in notes-musics ("jazz/just-one-more-drink.mp3")."""

    # a quoted "<folder>/<file>.<audio>": a track of notes-musics; the sound effects of the engine
    # ("audio/wolf.mp3") and the live streams (https://...) are not
    TRACK = re.compile(r"""["'`]((?!audio/)[a-z0-9-]+/[a-z0-9-]+\.(?:mp3|m4a|ogg|opus|webm))["'`]""")

    def tracks(self):
        found = {}
        for js in sorted((HERE / "notes_engine" / "site" / "js").glob("*.js")):
            for m in self.TRACK.finditer(js.read_text(encoding="utf-8")):
                found.setdefault(m[1], js.name)
        return found

    def test_engine_audio_is_sound_effects_only(self):
        # the engine's audio/ holds short sound effects (the howl: 0.2 MB); music goes to notes-musics
        audio = HERE / "notes_engine" / "site" / "audio"
        big = [p.name for p in audio.iterdir() if p.stat().st_size > 1024 * 1024]
        self.assertEqual(big, [], "music belongs in notes-musics")

    def test_players_name_tracks(self):
        self.assertIn("jazz/just-one-more-drink.mp3", self.tracks())

    @unittest.skipUnless((MUSICS / ".git").exists(), "notes-musics is not cloned next to the engine")
    def test_every_track_is_committed_in_notes_musics(self):
        # its committed files, what GitHub Pages serves (CI clones it without the files' contents)
        committed = set(subprocess.run(["git", "-C", str(MUSICS), "ls-tree", "-r", "--name-only", "HEAD"],
                                       capture_output=True, text=True, check=True).stdout.split())
        missing = [f"{path} (in {js})" for path, js in self.tracks().items() if path not in committed]
        self.assertEqual(missing, [], "not committed in notes-musics")


@unittest.skipUnless(shutil.which("latexmk"), "latexmk is not installed")
class BuildTest(unittest.TestCase):
    def test_example_builds(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d) / "notes"
            shutil.copytree(HERE / "example", root)
            proc = subprocess.run([sys.executable, "-m", "notes_engine", "--root", str(root)],
                                  cwd=HERE, capture_output=True, text=True, encoding="utf-8",
                                  env={**__import__("os").environ, "PYTHONIOENCODING": "utf-8"})
            self.assertEqual(proc.returncode, 0, proc.stdout + proc.stderr)
            page = (root / "dist" / "index.html").read_text(encoding="utf-8")
            self.assertIn("<title>Demo notes</title>", page)
            self.assertIn('data-short="DEMO"', page)
            self.assertIn('data-music="https://alphaxt38g.github.io/notes-musics/"', page)
            self.assertIn("demo/course.pdf", page)
            self.assertTrue((root / "dist" / "demo" / "course.pdf").is_file())
            # the demo subject has a quiz/ folder: a Quiz button, and quiz-engine's files
            self.assertIn('href="#quiz/demo"', page)
            for f in ("quiz.js", "quiz.css", "demo/data.json"):
                self.assertTrue((root / "dist" / "quiz" / f).is_file(), f)


@unittest.skipUnless(shutil.which("latexmk"), "latexmk is not installed")
class CacheTest(unittest.TestCase):
    """--cache: from a bare checkout, only the documents whose sources changed are compiled again."""

    def setUp(self):
        d = tempfile.TemporaryDirectory()
        self.addCleanup(d.cleanup)
        self.root, self.cache = Path(d.name) / "notes", Path(d.name) / "cache"

    def checkout(self, **changes):
        """The notes as GitHub clones them: sources only, all of them just written."""
        from notes_engine.latex import build_subjects
        shutil.rmtree(self.root, ignore_errors=True)
        files = {"a": "one", "b": "two", **changes}
        (self.root / "s").mkdir(parents=True)
        (self.root / "subjects.json").write_text(json.dumps([{"id": "s", "name": "S", "exam": ""}]))
        for name, text in files.items():
            (self.root / "s" / f"{name}.tex").write_text("\\documentclass{article}\\begin{document}\\input{part-" + name + "}\\end{document}")
            (self.root / "s" / f"part-{name}.tex").write_text(text)
        config.load(self.root)
        results = build_subjects(["s"], jobs=2, cache=self.cache)
        # a PDF taken from the cache keeps its date
        dates = {n: (self.root / "s" / f"{n}.pdf").stat().st_mtime_ns for n in files if results[f"s/{n}.tex"] == "ok"}
        return results, dates

    def test_only_what_changed_is_compiled(self):
        results, first = self.checkout()
        self.assertEqual(results, {"s/a.tex": "ok", "s/b.tex": "ok"})
        _, second = self.checkout()
        self.assertEqual(second, first)
        _, third = self.checkout(b="changed")  # the \\input file changed, not b.tex
        self.assertEqual(third["a"], first["a"])
        self.assertNotEqual(third["b"], first["b"])

    def test_a_document_that_failed_is_not_kept(self):
        self.checkout()
        results, _ = self.checkout(b="\\undefinedcommand")
        self.assertEqual(results, {"s/a.tex": "ok", "s/b.tex": "error"})
        self.assertFalse((self.cache / "s" / "b.tex").exists())
        results, _ = self.checkout()
        self.assertEqual(results["s/b.tex"], "ok")


class CardTest(unittest.TestCase):
    """What a subject's card shows outside its folded sections (notes_engine/page.py)."""

    def card(self, *pdfs):
        from notes_engine.page import build_index
        d = tempfile.TemporaryDirectory()
        self.addCleanup(d.cleanup)
        root = Path(d.name)
        (root / "subjects.json").write_text(json.dumps([{"id": "s", "name": "S", "exam": ""}]))
        (root / "dist" / "s").mkdir(parents=True)
        for name in pdfs:
            (root / "dist" / "s" / name).write_bytes(b"")
        config.load(root)
        build_index()
        page = (root / "dist" / "index.html").read_text(encoding="utf-8")
        return re.search(r'<section style="--c:.*?</section>', page, re.S)[0]

    def test_the_cheat_sheet_is_visible_after_the_course_notes(self):
        visible, folded = self.card("extra.pdf", "cheatsheet.pdf", "course.pdf").split('<li class="fold">')
        self.assertEqual(re.findall(r'href="s/(.*?)"', visible), ["course.pdf", "cheatsheet.pdf"])
        self.assertEqual(re.findall(r'href="s/(.*?)"', folded), ["extra.pdf"])

    def test_no_cheat_sheet_no_row(self):
        self.assertNotIn("Cheat sheet", self.card("course.pdf", "extra.pdf"))


class ExamOrderTest(unittest.TestCase):
    """The order of the cards (by_exam in notes_engine/page.py)."""

    def order(self, today, **exams):
        from notes_engine.page import by_exam
        return "".join(s["id"] for s in by_exam([{"id": i, "exam": e} for i, e in exams.items()], today))

    def test_next_exam_first_then_passed_then_no_date(self):
        self.assertEqual(self.order(date(2027, 1, 15), a="25 September 2026", b="", c="29 January 2027, 15:15",
                                    d="13 January 2027", e="Open book", f="18 January 2027 (2 hours)"), "fcdabe")

    def test_an_exam_has_passed_the_day_after(self):
        exams = {"a": "29 January 2027", "b": "13 January 2027"}
        self.assertEqual(self.order(date(2027, 1, 13), **exams), "ba")
        self.assertEqual(self.order(date(2027, 1, 14), **exams), "ab")

    def test_a_day_that_does_not_exist_is_no_date(self):
        self.assertEqual(self.order(date(2027, 1, 1), a="31 February 2027", b="1 March 2027"), "ba")


class QuizTest(unittest.TestCase):
    """The quizzes (notes_engine/quiz.py), built by quiz-engine: next to the engine or installed."""

    def setUp(self):
        from notes_engine import quiz
        self.quiz = quiz
        if quiz.engine() is None:
            self.skipTest("quiz-engine is neither next to the engine nor installed")

    def build(self, files):
        d = tempfile.TemporaryDirectory()
        self.addCleanup(d.cleanup)
        root = Path(d.name)
        (root / "subjects.json").write_text(json.dumps([{"id": "a", "name": "A", "exam": ""}, {"id": "b", "name": "B", "exam": ""}]))
        for rel, data in files.items():
            (root / rel).parent.mkdir(parents=True, exist_ok=True)
            (root / rel).write_text(json.dumps(data), encoding="utf-8")
        config.load(root)
        return root, self.quiz.build_quizzes()

    def test_subjects_with_a_quiz_folder_are_built(self):
        q = {"questions": [{"type": "tf", "question": "q", "answer": True}]}
        root, built = self.build({"a/quiz/01.json": q})
        self.assertEqual(built, {"a": 1})
        self.assertTrue((root / "dist" / "quiz" / "a" / "data.json").is_file())

    def test_a_broken_quiz_is_left_out(self):
        good = {"questions": [{"type": "tf", "question": "q", "answer": True}]}
        bad = {"questions": [{"type": "tf", "question": "q", "answer": "yes"}]}
        _, built = self.build({"a/quiz/01.json": good, "b/quiz/01.json": bad})
        self.assertEqual(built, {"a": 1})


if __name__ == "__main__":
    unittest.main()
