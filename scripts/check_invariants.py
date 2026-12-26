#!/usr/bin/env python3
"""Property-style invariant checks for the merged graph, lessons, and age bands.

Live dataset checks (exit 1 on failure):
  - prerequisite-graph acyclicity (Kahn, same idea as ext/build.py)
  - no self-edges / dangling dependency endpoints
  - age monotonicity on hard edges (prereq start ≤ dependent start)
  - topic age-range schema (0 ≤ start ≤ end ≤ 18)
  - lesson topicId resolves; goals targets and band ids resolve
  - resources use https URLs

Retained counterexamples: scripts/eval/fixtures/invariants/*.json
Each fixture is a tiny synthetic graph/lesson payload that must FAIL a named
check. When a new live failure is found worth keeping, save it with:

  python3 scripts/check_invariants.py --save-counterexample NAME

Usage:
  python3 scripts/check_invariants.py
  python3 scripts/check_invariants.py --fixtures-only
  python3 scripts/check_invariants.py --save-counterexample cycle_demo
"""
from __future__ import annotations

import argparse
import collections
import glob
import json
import os
import sys
from datetime import date

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FIXDIR = os.path.join(ROOT, "scripts", "eval", "fixtures", "invariants")
os.chdir(ROOT)


def load(path):
    with open(path, encoding="utf-8") as f:
        return json.load(f)


# --- pure checkers (operate on plain dict payloads; fixtures reuse them) -----

def check_acyclic(topics, edges):
    """Return a list of problem strings. Empty means acyclic."""
    nodes = {t["id"] for t in topics}
    indeg = collections.defaultdict(int)
    adj = collections.defaultdict(list)
    for e in edges:
        a, b = e.get("prerequisiteId"), e.get("topicId")
        if a not in nodes or b not in nodes:
            continue
        adj[a].append(b)
        indeg[b] += 1
    q = collections.deque(n for n in nodes if indeg[n] == 0)
    seen = 0
    while q:
        n = q.popleft()
        seen += 1
        for m in adj[n]:
            indeg[m] -= 1
            if indeg[m] == 0:
                q.append(m)
    if seen != len(nodes):
        return [f"cycle detected: {len(nodes) - seen} nodes remain"]
    return []


def check_edge_integrity(topics, edges):
    ids = {t["id"] for t in topics}
    bad = []
    pairs = []
    for e in edges:
        a, b = e.get("prerequisiteId"), e.get("topicId")
        if a not in ids:
            bad.append(f"dangling prerequisiteId {a}")
        if b not in ids:
            bad.append(f"dangling topicId {b}")
        if a == b:
            bad.append(f"self-edge on {a}")
        pairs.append((a, b))
    if len(pairs) != len(set(pairs)):
        bad.append("duplicate edges")
    return bad


def check_age_monotonic_hard(topics, edges, skip_both_in=None):
    """Hard-edge age monotonicity (prereq start ≤ dependent start).

    skip_both_in: optional set of topic ids. Edges whose both endpoints are in
    that set are skipped. Live runs pass the upstream v1 id set so we match
    ext/build.py (age checks apply to extension edges only; a handful of
    upstream v1 inversions are retained as fixtures, not live failures).
    """
    by = {t["id"]: t for t in topics}
    skip = skip_both_in or set()
    bad = []
    for e in edges:
        if e.get("strength") != "hard":
            continue
        a, b = e.get("prerequisiteId"), e.get("topicId")
        if a not in by or b not in by:
            continue
        if a in skip and b in skip:
            continue
        if by[a]["ageRangeStart"] > by[b]["ageRangeStart"]:
            bad.append(
                f"age: {by[b].get('name', b)} ({by[b]['ageRangeStart']}) "
                f"<- {by[a].get('name', a)} ({by[a]['ageRangeStart']}) [hard]"
            )
    return bad


def check_age_schema(topics):
    bad = []
    for t in topics:
        a0, a1 = t.get("ageRangeStart"), t.get("ageRangeEnd")
        if not isinstance(a0, int) or not isinstance(a1, int):
            bad.append(f"non-int ages on {t.get('id')}")
            continue
        if not (0 <= a0 <= a1 <= 18):
            bad.append(f"bad age range on {t.get('id')}: {a0}-{a1}")
    return bad


def check_lesson_links(lessons, topic_ids, goals=None, bands=None, resources=None):
    """lessons: list of {file, topicId}; goals/bands/resources optional dicts."""
    bad = []
    seen = {}
    for L in lessons:
        tid, f = L.get("topicId"), L.get("file", "?")
        if tid not in topic_ids:
            bad.append(f"{f}: topicId {tid} not in topics")
        elif tid in seen:
            bad.append(f"{f}: topicId {tid} already has lesson {seen[tid]}")
        else:
            seen[tid] = f
    if goals:
        for g in goals.get("goals") or []:
            t = g.get("target")
            if t and t not in topic_ids:
                bad.append(f"goals.json: unknown target {t} for {g.get('id')}")
            for bid in g.get("for") or []:
                if bands and bid not in bands:
                    bad.append(f"goals.json: goal {g.get('id')} unknown band {bid}")
        for b in goals.get("bands") or []:
            if "id" not in b:
                bad.append("goals.json: band missing id")
            a = b.get("assumeKnownUpTo")
            if a is not None and not (isinstance(a, int) and 0 <= a <= 18):
                bad.append(f"goals.json: band {b.get('id')} bad assumeKnownUpTo {a}")
    if resources:
        for r in resources.get("resources") or []:
            url = r.get("url") or ""
            if not url.startswith("https://"):
                bad.append(f"resources.json: non-https url {url}")
    return bad


# Map fixture "expect" names to checkers that take a fixture payload.
FIXTURE_CHECKS = {
    "acyclic": lambda p: check_acyclic(p["topics"], p["edges"]),
    "edge_integrity": lambda p: check_edge_integrity(p["topics"], p["edges"]),
    # Fixtures always check the full payload (no v1 skip).
    "age_monotonic_hard": lambda p: check_age_monotonic_hard(p["topics"], p["edges"], skip_both_in=None),
    "age_schema": lambda p: check_age_schema(p["topics"]),
    "lesson_links": lambda p: check_lesson_links(
        p.get("lessons") or [],
        {t["id"] for t in p.get("topics") or []},
        goals=p.get("goals"),
        bands={b["id"] for b in (p.get("goals") or {}).get("bands") or []},
        resources=p.get("resources"),
    ),
}


def live_payload():
    topics = load("out/merged/data/topics.json")["topics"]
    edges = load("out/merged/data/dependencies.json")["dependencies"]
    lessons = []
    for f in sorted(glob.glob("learn/lessons/*.json")):
        try:
            d = load(f)
            lessons.append({"file": f, "topicId": d.get("topicId")})
        except (OSError, json.JSONDecodeError, TypeError):
            lessons.append({"file": f, "topicId": None})
    goals = load("learn/goals.json")
    resources = load("learn/resources.json")
    return topics, edges, lessons, goals, resources


def v1_topic_ids():
    """Upstream taxonomy topic ids under data/ (not the secondary extension)."""
    path = os.path.join(ROOT, "data", "topics.json")
    if not os.path.exists(path):
        return set()
    return {t["id"] for t in load(path)["topics"]}


def run_live():
    topics, edges, lessons, goals, resources = live_payload()
    bands = {b["id"] for b in goals.get("bands") or []}
    report = {
        "acyclic": check_acyclic(topics, edges),
        "edge_integrity": check_edge_integrity(topics, edges),
        # Match ext/build.py: age monotonicity is enforced on extension edges;
        # known upstream v1 inversions stay as retained fixtures only.
        "age_monotonic_hard": check_age_monotonic_hard(
            topics, edges, skip_both_in=v1_topic_ids()
        ),
        "age_schema": check_age_schema(topics),
        "lesson_links": check_lesson_links(
            lessons, {t["id"] for t in topics}, goals=goals, bands=bands, resources=resources
        ),
    }
    return report


def run_fixtures():
    """Each fixture must produce ≥1 problem for its expect check."""
    bad = []
    files = sorted(glob.glob(os.path.join(FIXDIR, "*.json")))
    if not files:
        bad.append(f"no fixtures in {FIXDIR}")
        return bad
    for path in files:
        try:
            p = load(path)
        except (OSError, json.JSONDecodeError) as e:
            bad.append(f"{os.path.basename(path)}: unreadable ({e})")
            continue
        expect = p.get("expect")
        if expect not in FIXTURE_CHECKS:
            bad.append(f"{os.path.basename(path)}: unknown expect {expect!r}")
            continue
        problems = FIXTURE_CHECKS[expect](p)
        if not problems:
            bad.append(
                f"{os.path.basename(path)}: expected {expect} to fail, but checker returned no problems"
            )
    return bad


def save_counterexample(name, live_report):
    """Persist the first failing live check as a tiny fixture (topics/edges trimmed)."""
    os.makedirs(FIXDIR, exist_ok=True)
    failing = [(k, v) for k, v in live_report.items() if v]
    if not failing:
        print("no live failures to save")
        return 1
    kind, problems = failing[0]
    topics, edges, lessons, goals, resources = live_payload()
    # Minimal payload: keep only topics/edges mentioned in the first problem when possible.
    payload = {
        "about": (
            "Retained counterexample for scripts/check_invariants.py. "
            "Must keep failing the named expect check. Do not 'fix' the fixture to make the test pass; "
            "fix the checker or the live data instead."
        ),
        "expect": kind,
        "savedOn": date.today().isoformat(),
        "problems": problems[:5],
        "topics": topics[:3] if kind in ("age_schema",) else [],
        "edges": [],
        "lessons": [],
        "goals": None,
        "resources": None,
    }
    # For graph failures, build a tiny explicit cycle / bad edge the checker will catch.
    if kind == "acyclic":
        payload["topics"] = [
            {"id": "mt_fix_a", "name": "A", "ageRangeStart": 5, "ageRangeEnd": 6},
            {"id": "mt_fix_b", "name": "B", "ageRangeStart": 5, "ageRangeEnd": 6},
        ]
        payload["edges"] = [
            {"prerequisiteId": "mt_fix_a", "topicId": "mt_fix_b", "strength": "hard"},
            {"prerequisiteId": "mt_fix_b", "topicId": "mt_fix_a", "strength": "hard"},
        ]
    elif kind == "age_monotonic_hard":
        payload["topics"] = [
            {"id": "mt_fix_old", "name": "Older prereq", "ageRangeStart": 10, "ageRangeEnd": 12},
            {"id": "mt_fix_young", "name": "Younger dependent", "ageRangeStart": 5, "ageRangeEnd": 7},
        ]
        payload["edges"] = [
            {"prerequisiteId": "mt_fix_old", "topicId": "mt_fix_young", "strength": "hard"},
        ]
    elif kind == "lesson_links":
        payload["topics"] = [{"id": "mt_fix_ok", "name": "Ok", "ageRangeStart": 4, "ageRangeEnd": 5}]
        payload["lessons"] = [{"file": "learn/lessons/fix-missing-topic.json", "topicId": "mt_fix_missing"}]
    elif kind == "age_schema":
        payload["topics"] = [
            {"id": "mt_fix_bad", "name": "Bad ages", "ageRangeStart": 12, "ageRangeEnd": 5},
        ]
    elif kind == "edge_integrity":
        payload["topics"] = [{"id": "mt_fix_a", "name": "A", "ageRangeStart": 4, "ageRangeEnd": 5}]
        payload["edges"] = [
            {"prerequisiteId": "mt_fix_a", "topicId": "mt_fix_a", "strength": "hard"},
        ]
    safe = "".join(c if c.isalnum() or c in "-_" else "_" for c in name) or "counterexample"
    path = os.path.join(FIXDIR, f"{safe}.json")
    if os.path.exists(path):
        print(f"refusing to overwrite existing fixture {path}")
        return 1
    with open(path, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=1)
        f.write("\n")
    print(f"saved {path} (expect={kind})")
    return 0


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--fixtures-only", action="store_true", help="only verify retained counterexample fixtures")
    ap.add_argument(
        "--save-counterexample",
        metavar="NAME",
        help="if live checks fail, write a tiny fixture under scripts/eval/fixtures/invariants/",
    )
    args = ap.parse_args()

    fixture_problems = run_fixtures()
    live_report = {} if args.fixtures_only else run_live()

    if args.save_counterexample and not args.fixtures_only:
        sys.exit(save_counterexample(args.save_counterexample, live_report))

    ok = True
    if not args.fixtures_only:
        print("=== live invariants ===")
        for name, problems in live_report.items():
            if problems:
                ok = False
                print(f"FAIL {name}: {len(problems)}")
                for p in problems[:8]:
                    print(f"  {p}")
                if len(problems) > 8:
                    print(f"  … +{len(problems) - 8} more")
            else:
                print(f"OK   {name}")

    print("=== retained counterexample fixtures ===")
    if fixture_problems:
        ok = False
        for p in fixture_problems:
            print(f"FAIL {p}")
    else:
        n = len(glob.glob(os.path.join(FIXDIR, "*.json")))
        print(f"OK   {n} fixtures still fail as expected")

    print(f"SUMMARY: {'PASS' if ok else 'FAIL'}")
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
