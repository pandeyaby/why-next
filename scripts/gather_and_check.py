#!/usr/bin/env python3
"""Lesson-builder gather-and-check (L1).

One entry point for the state dump and preflight/postflight checks that agents
used to re-derive by hand before and after a flagship lesson run.

Usage (from repo root):
  python3 scripts/gather_and_check.py              # gather + checks
  python3 scripts/gather_and_check.py --gather-only
  python3 scripts/gather_and_check.py --check-only
  python3 scripts/gather_and_check.py --json        # machine-readable summary
  python3 scripts/gather_and_check.py --full        # also run scripts/check_all.sh

Exit 0 only when every requested check passes. Does not author lessons or
replace scripts/lesson_pipeline.py gates.
"""
from __future__ import annotations

import argparse
import collections
import glob
import json
import os
import subprocess
import sys
from datetime import date

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

# Match scripts/eval/guide_eval.mjs: CI fails when more than this many lessons lack vectors.
VECTOR_MISSING_CAP = 30
# Ranker rule (scripts/pipeline/rank.cjs): at least 2 of every 3 picks ages 2–11.
YOUNG_END = 11


def sh(args, check=False, capture=True):
    return subprocess.run(
        args, cwd=ROOT, text=True, capture_output=capture,
        check=check)


def git_state():
    branch = sh(["git", "rev-parse", "--abbrev-ref", "HEAD"]).stdout.strip()
    head = sh(["git", "rev-parse", "--short", "HEAD"]).stdout.strip()
    dirty = bool(sh(["git", "status", "--porcelain"]).stdout.strip())
    return {"branch": branch, "head": head, "dirty": dirty}


def load_json(path):
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def topic_index():
    path = "out/merged/data/topics.json"
    if not os.path.exists(path):
        return {}
    return {t["id"]: t for t in load_json(path)["topics"]}


def queue_state(topics):
    q = load_json("learn/pipeline/queue.json")
    done = q.get("done") or []
    last = done[-6:]
    rows = []
    young = 0
    subjects = []
    for d in last:
        t = topics.get(d.get("topic")) or {}
        a0, a1 = t.get("ageRangeStart"), t.get("ageRangeEnd")
        subj = t.get("subject") or "?"
        subjects.append(subj)
        if a0 is not None and a0 < YOUNG_END:
            young += 1
        rows.append({
            "title": d.get("title"),
            "topic": d.get("topic"),
            "lesson": d.get("lesson"),
            "ages": f"{a0}-{a1}" if a0 is not None else "?",
            "subject": subj,
            "young": a0 is not None and a0 < YOUNG_END,
        })
    # Sliding groups of 3 in the last 6: report how many ages-2–11 in each trio.
    trios = []
    for i in range(0, len(rows) - 2, 3):
        chunk = rows[i:i + 3]
        trios.append(sum(1 for r in chunk if r["young"]))
    return {
        "done": len(done),
        "failed": len(q.get("failed") or []),
        "skipped": len(q.get("skipped") or []),
        "next": len(q.get("next") or []),
        "last6": rows,
        "young_in_last6": young,
        "young_per_trio": trios,
        "subjects_last6": subjects,
        "next_front": [
            {"name": t.get("name"), "downstream": t.get("downstream")}
            for t in (q.get("next") or [])[:5]
        ],
    }


def wave_number(path):
    """Numeric wave from ext/src_youngN.py or src_youngN_*.py (not digit soup)."""
    base = os.path.basename(path)
    if not base.startswith("src_young"):
        return -1
    rest = base[len("src_young"):]
    digits = []
    for ch in rest:
        if ch.isdigit():
            digits.append(ch)
        else:
            break
    return int("".join(digits) or 0)


def wave_tip():
    waves = sorted(glob.glob("ext/src_young*.py"), key=lambda p: (wave_number(p), p))
    if not waves:
        return None
    tip = waves[-1]
    return {"path": tip, "name": os.path.basename(tip), "n": wave_number(tip)}


def vector_state():
    lesson_ids = set()
    for f in glob.glob("learn/lessons/*.json"):
        try:
            lesson_ids.add(load_json(f)["topicId"])
        except (OSError, json.JSONDecodeError, KeyError, TypeError):
            continue
    vec_path = "api/_kb_vectors.json"
    have = set()
    if os.path.exists(vec_path):
        try:
            have = {i["id"] for i in load_json(vec_path).get("items") or [] if isinstance(i, dict) and "id" in i}
        except (OSError, json.JSONDecodeError, TypeError):
            have = set()
    missing = sorted(lesson_ids - have)
    return {
        "lessons": len(lesson_ids),
        "indexed": len(lesson_ids & have),
        "missing": len(missing),
        "missing_ids": missing[:20],
        "cap": VECTOR_MISSING_CAP,
        "over_cap": len(missing) > VECTOR_MISSING_CAP,
    }


def run_check(name, args):
    """Run a check command; return {name, ok, detail}."""
    r = sh(args)
    out = ((r.stdout or "") + (r.stderr or "")).strip()
    # Keep the last non-empty line as a compact detail (validators print a summary last).
    lines = [ln for ln in out.splitlines() if ln.strip()]
    detail = lines[-1] if lines else f"exit {r.returncode}"
    if len(detail) > 200:
        detail = detail[:197] + "…"
    return {"name": name, "ok": r.returncode == 0, "detail": detail, "code": r.returncode}


def gather():
    topics = topic_index()
    g = {
        "date": date.today().isoformat(),
        "git": git_state(),
        "queue": queue_state(topics),
        "wave": wave_tip(),
        "vectors": vector_state(),
    }
    # Soft age-mix signal for the last 6 (informational; ranker enforces on picks).
    q = g["queue"]
    g["age_mix_ok"] = all(n >= 2 for n in q["young_per_trio"]) if q["young_per_trio"] else True
    return g


def checks(full=False):
    # Viewer freshness first: catches a stale out/wn after a hand-edit of
    # learn/flag_*.js in a few seconds (CI run 51842832931, 2026-12-25).
    rows = [
        run_check("viewer_fresh", [sys.executable, "scripts/check_viewer_fresh.py"]),
        run_check("validate_lessons", [sys.executable, "learn/validate_lessons.py"]),
        run_check("goal_coverage", [sys.executable, "learn/goal_coverage.py"]),
        run_check("guide_eval_offline", ["node", "scripts/eval/guide_eval.mjs", "--offline"]),
        run_check("invariants", [sys.executable, "scripts/check_invariants.py"]),
    ]
    if full:
        rows.append(run_check("check_all", ["sh", "scripts/check_all.sh"]))
    return rows


def print_gather(g):
    git = g["git"]
    dirty = " dirty" if git["dirty"] else " clean"
    print(f"git: {git['branch']} @{git['head']} ({dirty.strip()})")
    q = g["queue"]
    print(f"queue: done={q['done']} failed={q['failed']} skipped={q['skipped']} next={q['next']}")
    if q["last6"]:
        print("last6:")
        for r in q["last6"]:
            flag = "young" if r["young"] else "older"
            print(f"  {r['title']} · {r['subject']} {r['ages']} ({flag})")
    if q["young_per_trio"]:
        print(
            f"age_mix: young_in_last6={q['young_in_last6']}/6 · "
            f"per trio {q['young_per_trio']} (want ≥2 each) · "
            f"{'ok' if g['age_mix_ok'] else 'WARN below target'}"
        )
    subj_counts = collections.Counter(q["subjects_last6"])
    if subj_counts:
        print("subjects_last6: " + ", ".join(f"{s}×{n}" for s, n in subj_counts.most_common()))
    if q["next_front"]:
        print("next: " + ", ".join(f"{t['name']} [{t['downstream']}]" for t in q["next_front"]))
    w = g.get("wave")
    if w:
        print(f"wave_tip: {w['name']}")
    v = g["vectors"]
    print(
        f"vectors: lessons={v['lessons']} indexed={v['indexed']} "
        f"missing={v['missing']} (cap {v['cap']})"
        + (" OVER CAP" if v["over_cap"] else "")
    )
    if v["missing_ids"] and v["missing"]:
        print("  missing sample: " + ", ".join(v["missing_ids"][:8]))


def print_checks(rows):
    print("--- checks ---")
    for r in rows:
        mark = "OK" if r["ok"] else "FAIL"
        print(f"{r['name']}: {mark} — {r['detail']}")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--gather-only", action="store_true", help="print repo state only")
    ap.add_argument("--check-only", action="store_true", help="run checks only")
    ap.add_argument("--full", action="store_true", help="also run scripts/check_all.sh")
    ap.add_argument("--json", action="store_true", dest="as_json", help="emit one JSON object")
    args = ap.parse_args()
    if args.gather_only and args.check_only:
        ap.error("use only one of --gather-only / --check-only")

    do_gather = not args.check_only
    do_check = not args.gather_only

    out = {"ok": True}
    if do_gather:
        out["gather"] = gather()
        # Missing vectors over the CI cap fails gather (same floor as offline eval).
        if out["gather"]["vectors"]["over_cap"]:
            out["ok"] = False
    if do_check:
        out["checks"] = checks(full=args.full)
        if any(not r["ok"] for r in out["checks"]):
            out["ok"] = False

    if args.as_json:
        print(json.dumps(out, indent=2, sort_keys=True))
    else:
        print("=== Why Next gather-and-check ===")
        if do_gather:
            print_gather(out["gather"])
        if do_check:
            print_checks(out["checks"])
        print(f"SUMMARY: {'PASS' if out['ok'] else 'FAIL'}")
    sys.exit(0 if out["ok"] else 1)


if __name__ == "__main__":
    main()
