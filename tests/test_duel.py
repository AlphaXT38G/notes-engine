"""The samurai's duel: the page the site serves is made of the sources, whole and for older phones too.

Run from the repository root: python -m unittest discover -s tests
The fight itself is checked in a browser, by tools/sakura/duel/rules.mjs and sim.mjs (see AGENTS.md, "The duel").
"""
import json
import re
import shutil
import subprocess
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from notes_engine.page import TOO_NEW  # noqa: E402

FIGHT = ROOT / "tools/sakura/duel/fight"
SITE = ROOT / "notes_engine/site/duel"


def flat(text):
    """As site.py writes it: no indentation, one kind of line end."""
    return re.sub(r"\n +", "\n", text.replace("\r\n", "\n"))


class DuelPage(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.page = (SITE / "duel.js").read_text(encoding="utf-8").replace("\r\n", "\n")
        cls.bodies = json.loads((ROOT / "tools/sakura/duel/skins/bodies.json").read_text(encoding="utf-8"))
        cls.fighters = [who for who in cls.bodies["sheets"] if (FIGHT / f"{who}.js").exists()]
        cls.sources = sorted(FIGHT.glob("*.js"))

    def test_made_of_the_sources(self):
        """A change in fight/ not followed by `python site.py`, or a file site.py does not join, would never be played."""
        for f in self.sources:
            with self.subTest(file=f.name):
                there = flat(f.read_text(encoding="utf-8")).strip() in self.page  # assertIn would print the whole page
                self.assertTrue(there, "run python site.py in tools/sakura/duel (and see its list of files)")

    def test_every_fighter_has_his_pictures(self):
        for who in self.fighters:
            with self.subTest(fighter=who):
                self.assertTrue((SITE / f"{who}-front34.webp").stat().st_size > 10_000)

    def test_names_are_unique(self):
        """The files share one scope: the same name twice is a syntax error, or worse, one hiding the other."""
        seen = {}
        for f in self.sources:
            for name in re.findall(r"^(?:const|let|function) (\w+)", f.read_text(encoding="utf-8"), re.M):
                self.assertNotIn(name, seen, f"{name}: {seen.get(name)} and {f.name}")
                seen[name] = f.name

    def test_older_phones(self):
        code = re.sub(r"(^|\s)//.*$", "", self.page, flags=re.M)
        for pattern, what in TOO_NEW.items():
            with self.subTest(what=what):
                self.assertIsNone(re.search(pattern, code, re.M))

    @unittest.skipUnless(shutil.which("node"), "node is not installed")
    def test_syntax(self):
        done = subprocess.run(["node", "--check", str(SITE / "duel.js")], capture_output=True, text=True)
        self.assertEqual(done.returncode, 0, done.stderr[:400])


if __name__ == "__main__":
    unittest.main()
