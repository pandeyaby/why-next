#!/usr/bin/env python3
"""Fail fast if out/viewer*.html and out/wn/*.js do not match a fresh make_viewer build.

The lessons validator used to run this check only after scanning every lesson
(~30s). Hand-edits to learn/flag_*.js that forget `python3 ext/make_viewer.py`
then waste a full CI validate job (e.g. visual-draft run 51842832931 on
2026-12-25). Run this script (or gather_and_check) before the long walk.

Usage (repo root):
  python3 scripts/check_viewer_fresh.py
"""
from __future__ import annotations

import glob
import os
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def rel_viewer(root: str) -> list[str]:
    return sorted(
        os.path.relpath(f, root)
        for f in glob.glob(f"{root}/viewer*.html") + glob.glob(f"{root}/wn/*.js")
    )


def check() -> list[tuple[str, str]]:
    """Return (path, message) failures; empty means the committed viewer is fresh."""
    errs: list[tuple[str, str]] = []
    with tempfile.TemporaryDirectory() as tmp:
        env = {**os.environ, "WHYNEXT_VIEWER_DIR": tmp}
        r = subprocess.run(
            [sys.executable, os.path.join(ROOT, "ext/make_viewer.py")],
            cwd=ROOT,
            env=env,
            capture_output=True,
            text=True,
        )
        if r.returncode != 0:
            detail = ((r.stderr or "") + (r.stdout or "")).strip()[-400:]
            return [("ext/make_viewer.py", f"build failed: {detail}")]
        out_root = os.path.join(ROOT, "out")
        if rel_viewer(tmp) != rel_viewer(out_root):
            return [("out/wn", "file list out of date; run python3 ext/make_viewer.py and commit")]
        for f in rel_viewer(tmp):
            built = open(os.path.join(tmp, f), "rb").read()
            committed = os.path.join(out_root, f)
            if not os.path.exists(committed) or open(committed, "rb").read() != built:
                errs.append((f"out/{f}", "out of date; run python3 ext/make_viewer.py and commit"))
                break
    return errs


def main() -> int:
    os.chdir(ROOT)
    errs = check()
    if errs:
        print("\n".join(f"FAIL {path}: {msg}" for path, msg in errs))
        return 1
    print("viewer bundle up to date")
    return 0


if __name__ == "__main__":
    sys.exit(main())
