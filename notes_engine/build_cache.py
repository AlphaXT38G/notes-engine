"""What LaTeX made, kept from one build to the next (`notes-engine --cache DIR`).

latexmk already skips a document none of whose sources changed (it compares their contents), but
only if it finds its own files (.fdb_latexmk, .aux, .pdf...) next to the .tex. On GitHub each
build starts from a bare checkout: DIR holds those files, one folder per document
(DIR/<subject>/<path of the .tex>/), and pages.yml keeps DIR between runs.

Only files that LaTeX wrote are kept, as listed by its .fls: never a source, nor a PDF given by a
professor, which an old copy would overwrite.
"""

import shutil
from pathlib import Path


def products(tex):
    """Files the last run on a .tex wrote next to it (.pdf, .aux, .toc, .log...), and latexmk's own two."""
    fls = tex.with_suffix(".fls")
    if not fls.exists():
        return []
    names = {fls.name, tex.with_suffix(".fdb_latexmk").name}
    for line in fls.read_text(encoding="utf-8", errors="replace").splitlines():
        if line.startswith("OUTPUT "):
            path = tex.parent / line[len("OUTPUT "):]  # an absolute path stays as it is
            if path.resolve().parent == tex.parent.resolve():
                names.add(path.name)
    return [tex.parent / n for n in sorted(names) if (tex.parent / n).is_file()]


def restore(kept, tex):
    """Put the kept files of a document back next to it (nothing if there are none)."""
    if kept.is_dir():
        for f in kept.iterdir():
            if f.is_file():
                shutil.copy2(f, tex.parent / f.name)


def store(kept, tex):
    """Keep the files of a document that compiled, in place of the older ones.

    Copied aside, then renamed: a build cancelled in the middle never leaves half a document.
    """
    aside = kept.with_name(kept.name + ".part")
    shutil.rmtree(aside, ignore_errors=True)
    aside.mkdir(parents=True)
    for f in products(tex):
        shutil.copy2(f, aside / f.name)
    forget(kept)
    aside.rename(kept)


def forget(kept):
    """Drop a document that failed: the next build starts it from scratch."""
    shutil.rmtree(kept, ignore_errors=True)
