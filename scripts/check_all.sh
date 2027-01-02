#!/bin/sh
# Every check CI runs, in the same order. Run locally before pushing.
# Lesson-builder preflight/postflight summary: python3 scripts/gather_and_check.py
set -eu
cd "$(git rev-parse --show-toplevel)"
echo "== upstream validator";  node scripts/validate.mjs
echo "== merged validator";    (cd out/merged && node scripts/validate.mjs)
echo "== schema check";        python3 ext/check_schema.py
echo "== demo 162-combo test"; node site/build/test_infer.cjs
echo "== viewer bundle freshness"; python3 scripts/check_viewer_fresh.py
echo "== lessons validator"; python3 learn/validate_lessons.py
echo "== goal-path coverage"; python3 learn/goal_coverage.py
echo "== graph/lesson invariants"; python3 scripts/check_invariants.py
echo "== deterministic build"; sh scripts/check_deterministic.sh
echo "== guide eval (offline)"; node scripts/eval/guide_eval.mjs --offline
echo "== review scaffold tests"; python3 tests/test_review_scaffold.py
