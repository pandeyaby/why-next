#!/bin/sh
# Every check CI runs, in the same order (.github/workflows/validate.yml). Run locally before pushing.
set -eu
cd "$(git rev-parse --show-toplevel)"
echo "== upstream validator";  node scripts/validate.mjs
echo "== merged validator";    (cd out/merged && node scripts/validate.mjs)
echo "== schema check";        python3 ext/check_schema.py
echo "== lessons validator"; python3 learn/validate_lessons.py
echo "== goal-path coverage"; python3 learn/goal_coverage.py
echo "== demo 162-combo test"; node site/build/test_infer.cjs
echo "== guide eval (offline)"; node scripts/eval/guide_eval.mjs --offline
echo "== deterministic build"; sh scripts/check_deterministic.sh
