# Retained invariant counterexamples

Tiny synthetic payloads for `scripts/check_invariants.py`.

Each `*.json` file sets `"expect"` to one of: `acyclic`, `edge_integrity`,
`age_monotonic_hard`, `age_schema`, `lesson_links`. The matching checker must
keep failing on that fixture. That locks in the regression: a future change
that accidentally weakens the checker will fail CI.

Live age-monotonicity skips edges whose both ends are upstream v1 topics
(same scope as `ext/build.py`). A few v1 hard-edge age inversions remain in
`data/`; `age_inverted_hard.json` keeps the checker honest without failing CI
on that grandfathered upstream data.

When a new live failure is worth keeping forever:

```bash
python3 scripts/check_invariants.py --save-counterexample short-name
```

Do not edit a fixture so the check passes. Fix the live data or strengthen the
checker, then leave the fixture failing.
