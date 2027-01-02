#!/usr/bin/env python3
"""Start a lesson review: fill in what the gates can measure, leave the rest blank.

Output has the shape of learn/pipeline/reviews/<topicId>.json (bar: learn/pipeline/RUBRIC.md):
  filled   lab_distinct, readability, no_filler, accessibility (needs a browser result)
  blank    accuracy, misconceptions, lab_teaches, predictions, challenge_feedback, mobile, sources

Usage (from repo root):
  python3 scripts/review_scaffold.py LESSON.json                # print the scaffold
  python3 scripts/review_scaffold.py LESSON.json --browser      # rebuild the viewer, run walk.cjs, fill accessibility
  python3 scripts/review_scaffold.py LESSON.json --walk FILE    # same, from a saved walk.cjs result ("-" reads stdin)
  python3 scripts/review_scaffold.py LESSON.json --write        # save it; entries already filled in are kept
  python3 scripts/review_scaffold.py LESSON.json --write --refresh   # also re-measure entries this script filled in

A measured pass scores 9 (the bar), never 10. A failed gate scores 0. Anything not measured stays null, and
lesson_pipeline.py rejects a null score, so a scaffold cannot pass review until a reviewer fills in the rest.
A 9 here covers only what the evidence says was measured; lower it if the lesson deserves less.

Exit 0: no measured criterion failed. 1: at least one failed. 2: an input could not be used (nothing is written).
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "learn"))

import lesson_pipeline as lp  # noqa: E402
from readability import TARGETS, fk_grade  # noqa: E402

PASS_SCORE, FAIL_SCORE = 9, 0
# Evidence prefixes also mark an entry as this script's own, so --refresh knows what it may replace.
PASS_MARK, FAIL_MARK = "Measured: ", "Gate failed: "


class InputError(Exception):
    """An input file is missing, unreadable or the wrong shape."""


def blank():
    return {"score": None, "evidence": ""}


def passed(text):
    return {"score": PASS_SCORE, "evidence": PASS_MARK + text}


def failed(problems):
    return {"score": FAIL_SCORE, "evidence": FAIL_MARK + "; ".join(problems)}


def nearest(mine, others):
    """(similarity, name) of the closest text, using the pipeline's own shingle measure. Ties go to the first name."""
    return max(((lp.jaccard(mine, lp.shingles(text, 6)), name) for name, text in sorted(others)),
               key=lambda pair: pair[0], default=(0.0, "none"))


# ---------------- measured criteria: each returns (entry, note for the reviewer or "") ----------------

def measure_lab_distinct(lesson, path, walk):
    lab = (lesson.get("lab") or {}).get("type", "")
    src = lp.lab_file(lab) if lab.startswith("flag") else None
    if not src:  # gate_lab_distinct reports nothing here, which must not read as a pass
        return failed([f"lab: no learn/flag_*.js registers '{lab}', so there is no flagship lab to compare"]), ""
    reused = [p.name for p, other in lp.lessons_except(path) if (other.get("lab") or {}).get("type") == lab]
    problems = lp.gate_lab_distinct(lesson, path)
    if reused:
        problems.append(f"lab: type {lab} is already used by {', '.join(reused)}")
    if problems:
        return failed(problems), ""
    others = [(p.name, p.read_text()) for p in src.parent.glob("flag_*.js") if p != src and p.name != "flag_kit.js"]
    sim, name = nearest(lp.shingles(src.read_text(), 6), others)
    return passed(f"{src.name} passed the shingle gate against {len(others)} other labs; the closest is {name} "
                  f"at {sim:.1%} the same. No other lesson uses lab type {lab}."), ""


def measure_readability(lesson, path, walk):
    parts, over = [], []
    for level in ("kid", "adult"):
        text = " ".join(lesson["explain"][level])
        if not text.strip():
            return failed([f"explain.{level} has no text"]), ""
        grade, target = fk_grade(text), TARGETS[(lesson["audience"], level)]
        parts.append(f"{level} text reads at Flesch-Kincaid grade {grade:.1f} (target {target} or below, {len(text.split())} words)")
        if grade > target:
            over.append(f"{level} text is grade {grade:.1f}, target {target}")
    if over:  # the validator tolerates a little over the written target, so whether that is fine is a judgment
        return blank(), "over the rubric's target, reviewer decides: " + "; ".join(over)
    return passed(f"in {Path(path).name}, {' and '.join(parts)}."), ""


def measure_no_filler(lesson, path, walk):
    problems = [e for e in lp.gate_content(lesson, path) if e.startswith(("filler:", "duplicate:"))]
    if problems:
        return failed(problems), ""
    others = [(p.name, lp.text_of(other)) for p, other in lp.lessons_except(path)]
    sim, name = nearest(lp.shingles(lp.text_of(lesson), 6), others)
    return passed(f"none of the {len(lp.FILLER)} filler patterns match {Path(path).name}; its explanation is closest to "
                  f"{name} at {sim:.1%} the same, out of {len(others)} other lessons."), ""


def measure_accessibility(lesson, path, walk):
    if walk is None:
        return blank(), "no browser result; run with --browser or --walk FILE"
    src = lp.lab_file((lesson.get("lab") or {}).get("type", ""))
    if not src:
        return failed(["lab: no flagship lab source found"]), ""
    views = {name: walk[name] for name in ("desktop", "phone")
             if isinstance(walk.get(name), dict) and isinstance(walk[name].get("axe"), list)}
    problems = [f"axe found {', '.join(sorted(set(map(str, v['axe']))))} on {name}" for name, v in views.items() if v["axe"]]
    if "aria-label" not in src.read_text():
        problems.append(f"{src.name} has no live aria-label description of the canvas")
    if problems:
        return failed(problems), ""
    if walk.get("crash") or len(views) < 2:
        return blank(), f"the browser walk did not finish: {walk.get('crash') or 'axe results are missing'}"
    if walk.get("ok") is not True:
        return blank(), "axe is clean, but the browser gate failed for another reason (see its tasks, challenge and errors)"
    return passed(f"{src.name} on desktop and iPhone 13: axe (WCAG 2.1 AA) found no violations in either theme, Show me "
                  f"completed {views['desktop']['tasks']} desktop and {views['phone']['tasks']} phone tasks, and the source "
                  "sets an aria-label. Not measured: whether every drag also has a button."), ""


MEASURES = {"lab_distinct": measure_lab_distinct, "readability": measure_readability,
            "no_filler": measure_no_filler, "accessibility": measure_accessibility}


def measure(lesson, path, walk=None):
    """Run every measure. A crash is a failure, never a pass (same rule as lesson_pipeline.run_gates)."""
    entries, notes = {}, []
    for name, fn in MEASURES.items():
        try:
            entries[name], note = fn(lesson, path, walk)
        except Exception as e:
            entries[name], note = failed([f"check crashed: {type(e).__name__}: {e}"]), ""
        if note:
            notes.append(f"{name}: {note}")
    return entries, notes


# ---------------- combining with an existing review ----------------

def is_blank(entry):
    return entry.get("score") is None and not str(entry.get("evidence") or "").strip()


def is_scaffolded(entry):
    """True if this script wrote the entry and nobody has re-scored it. Edited wording cannot be detected."""
    score, evidence = entry.get("score"), str(entry.get("evidence") or "")
    return ((score == PASS_SCORE and evidence.startswith(PASS_MARK))
            or (score == FAIL_SCORE and evidence.startswith(FAIL_MARK)))


def build_review(entries, existing=None, refresh=False):
    """Merge measured entries into an existing review. Returns (review, notes). Filled-in entries are kept;
    refresh=True replaces the ones this script wrote."""
    review, notes = dict(existing or {}), []
    old = review.get("scores", {})
    scores = {}
    for name in lp.CRITERIA:
        new, prev = entries.get(name) or blank(), old.get(name)
        if prev is not None and not isinstance(prev, dict):
            notes.append(f"{name}: dropped a malformed entry ({prev!r})")
            prev = None
        if prev is None or is_blank(prev) or (refresh and name in MEASURES and is_scaffolded(prev)):
            scores[name] = new
            continue
        scores[name] = prev
        if new["score"] == FAIL_SCORE:
            notes.append(f"{name}: kept the saved entry, but {new['evidence']}")
        elif is_scaffolded(prev) and new["score"] is not None and new != prev:
            notes.append(f"{name}: kept the saved entry, but it measures differently now; --refresh replaces it")
    scores.update({name: entry for name, entry in old.items() if name not in scores})
    review["scores"] = scores
    review.setdefault("sources", [])
    return review, notes


# ---------------- input and output ----------------

def parse_object(text, label):
    try:
        data = json.loads(text)
    except ValueError as e:
        raise InputError(f"{label} is not valid JSON: {e}")
    if not isinstance(data, dict):
        raise InputError(f"{label} must be a JSON object")
    return data


def read_object(path):
    try:
        return parse_object(Path(path).read_text(encoding="utf-8"), str(path))
    except (OSError, UnicodeDecodeError) as e:
        raise InputError(f"cannot read {path}: {e}")


def load_lesson(path):
    lesson = read_object(path)
    if not re.fullmatch(r"[\w-]+", str(lesson.get("topicId") or "")):
        raise InputError(f"{path} has no usable topicId")
    return lesson


def load_existing(path):
    """The saved review, or None. A review we cannot read safely is never overwritten."""
    if not path.exists():
        return None
    review = read_object(path)
    if not isinstance(review.get("scores", {}), dict) or not isinstance(review.get("sources", []), list):
        raise InputError(f"{path} has an unexpected shape; fix it by hand first")
    return review


def run_browser(topic):
    """Rebuild the viewer, then walk the lab: the same two steps as lesson_pipeline.gate_browser."""
    build = lp.sh(["python3", "ext/make_viewer.py"])
    if build.returncode:
        raise InputError("viewer build failed: " + build.stderr.strip()[-400:])
    result = lp.sh(["node", "scripts/pipeline/walk.cjs", topic], timeout=600)
    lines = result.stdout.strip().splitlines()
    if not lines:
        raise InputError("walk.cjs printed no result: " + result.stderr.strip()[-400:])
    return parse_object(lines[-1], "walk.cjs output")


def load_walk(args, topic):
    if args.browser:
        walk = run_browser(topic)
    elif args.walk == "-":
        walk = parse_object(sys.stdin.read(), "the browser result on stdin")
    elif args.walk:
        walk = read_object(args.walk)
    else:
        return None
    if walk.get("id") != topic:
        raise InputError(f"the browser result is for {walk.get('id')}, not {topic}")
    return walk


def report(review, notes):
    """Tell the reviewer, on stderr, what is filled in and what is left."""
    scores = review["scores"]
    todo = [name for name in lp.CRITERIA if scores[name].get("score") is None]
    print("scored: " + (", ".join(f"{n}={scores[n]['score']}" for n in lp.CRITERIA if n not in todo) or "none"), file=sys.stderr)
    print("for the reviewer: " + (", ".join(todo + ([] if review["sources"] else ["sources"])) or "nothing left"), file=sys.stderr)
    for note in notes:
        print("note: " + note, file=sys.stderr)


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("lesson", help="path to learn/lessons/NNN-slug.json")
    source = ap.add_mutually_exclusive_group()
    source.add_argument("--walk", metavar="FILE", help="saved output of scripts/pipeline/walk.cjs for this lesson, or -")
    source.add_argument("--browser", action="store_true", help="rebuild the viewer and run walk.cjs now")
    ap.add_argument("--write", action="store_true", help="save to learn/pipeline/reviews/<topicId>.json")
    ap.add_argument("--refresh", action="store_true",
                    help="replace entries this script filled in earlier (loses any edits made to their wording)")
    args = ap.parse_args(argv)
    try:
        lesson = load_lesson(args.lesson)
        target = lp.REVIEWS / f"{lesson['topicId']}.json"
        existing = load_existing(target)
        entries, notes = measure(lesson, args.lesson, load_walk(args, lesson["topicId"]))
    except InputError as e:
        print(f"review_scaffold: {e}", file=sys.stderr)
        return 2
    review, merge_notes = build_review(entries, existing, args.refresh)
    text = json.dumps(review, indent=1, ensure_ascii=False) + "\n"
    if args.write:
        target.write_text(text, encoding="utf-8")
        print(f"wrote {target}", file=sys.stderr)
    else:
        print(text, end="")
    report(review, notes + merge_notes)
    return 1 if any(e["score"] == FAIL_SCORE for e in entries.values()) else 0


if __name__ == "__main__":
    sys.exit(main())
