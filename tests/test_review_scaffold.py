"""Tests for scripts/review_scaffold.py, on a tiny throwaway repo. Run: python3 tests/test_review_scaffold.py"""
import contextlib
import io
import json
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "scripts"))
import lesson_pipeline as lp  # noqa: E402
import review_scaffold as rs  # noqa: E402

JUDGED = [c for c in lp.CRITERIA if c not in rs.MEASURES]
LAB = "VIS.reg('{type}', () => {{ cv.setAttribute('aria-label', say()); {body} }})"
WORDS = {"flagown": "ramp cart push slide slope speed faster slower stop start roll tilt brake wheel",
         "flagother": "seed water soil light leaf root grow tall short green brown dry wet sun"}


def lesson(topic="mt_own", lab="flagown", **extra):
    return {"topicId": topic, "title": topic, "keyIdea": "A steep ramp makes a cart go fast.", "audience": "learner",
            "lab": {"type": lab}, "explain": {"kid": ["The cart is at the top.", "Let it go.", "It rolls down."],
                                            "adult": ["Tilt the ramp a bit.", "A common mistake is to push.", "Let it roll."]}, **extra}


def walk(topic="mt_own", ok=True, axe=(), **extra):
    view = {"steps": 6, "tasks": 5, "challenge": True, "axe": [], "errors": []}
    return {"ok": ok, "id": topic, "desktop": dict(view), "phone": {**view, "axe": list(axe)}, **extra}


class ScaffoldTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        root = Path(tmp.name)
        self.lessons, self.reviews = root / "learn/lessons", root / "learn/pipeline/reviews"
        self.lessons.mkdir(parents=True)
        self.reviews.mkdir(parents=True)
        patch = mock.patch.multiple(lp, ROOT=root, LESSONS=self.lessons, REVIEWS=self.reviews)
        patch.start()
        self.addCleanup(patch.stop)
        for lab, body in WORDS.items():
            (root / f"learn/flag_{lab[4:]}.js").write_text(LAB.format(type=lab, body=body))
        self.root, self.path, self.review = root, self.lessons / "001-own.json", self.reviews / "mt_own.json"
        self.save(lesson())
        other = lesson("mt_other", "flagother", explain={"kid": ["A seed needs water to grow tall and green."], "adult": ["Roots take in water from damp soil."]})
        (self.lessons / "002-other.json").write_text(json.dumps({**other, "keyIdea": "Seeds need water."}))

    def save(self, data):
        self.path.write_text(json.dumps(data))

    def run_cli(self, *args, walk_result=None):
        """Run the command; returns (exit code, stdout, stderr)."""
        if walk_result is not None:
            (self.root / "walk.json").write_text(json.dumps(walk_result))
            args += ("--walk", str(self.root / "walk.json"))
        out, err = io.StringIO(), io.StringIO()
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
            code = rs.main([str(self.path), *args])
        return code, out.getvalue(), err.getvalue()

    def scores(self, **kw):
        return json.loads(self.run_cli(**kw)[1])["scores"]

    def test_fills_measured_and_leaves_judgment_blank(self):
        code, out, _ = self.run_cli(walk_result=walk())
        review = json.loads(out)
        self.assertEqual(code, 0)
        self.assertEqual(list(review["scores"]), lp.CRITERIA)
        self.assertEqual(review["sources"], [])
        for name in rs.MEASURES:
            self.assertEqual(review["scores"][name]["score"], 9, name)
        for name in JUDGED:
            self.assertEqual(review["scores"][name], {"score": None, "evidence": ""}, name)

    def test_output_is_repeatable(self):
        self.assertEqual(self.run_cli(walk_result=walk()), self.run_cli(walk_result=walk()))

    def test_pipeline_rejects_the_scaffold_until_the_reviewer_finishes(self):
        self.run_cli("--write", walk_result=walk())
        errors = lp.gate_review(lesson(), self.path)
        self.assertEqual([e for e in errors if "not scored" in e], [f"review: {c} not scored" for c in JUDGED])
        self.assertTrue(any("source" in e for e in errors))
        review = json.loads(self.review.read_text())
        review["sources"] = ["A named source"]
        for name in JUDGED:
            review["scores"][name] = {"score": 9, "evidence": f"{name}: " + "concrete evidence from this lesson " * 2}
        self.review.write_text(json.dumps(review))
        self.assertEqual(lp.gate_review(lesson(), self.path), [])

    def test_filler_and_copied_text_fail(self):
        self.save(lesson(familyTip="Let's explore the ramp."))
        self.assertEqual(self.scores()["no_filler"]["score"], 0)
        self.save(lesson())
        (self.lessons / "003-copy.json").write_text(json.dumps(lesson("mt_copy", "flagother")))
        entry = self.scores()["no_filler"]
        self.assertEqual(entry["score"], 0)
        self.assertIn("003-copy.json", entry["evidence"])

    def test_lab_fails_when_copied_reused_or_missing(self):
        (self.root / "learn/flag_twin.js").write_text(LAB.format(type="flagtwin", body=WORDS["flagown"]))
        self.assertIn("flag_twin.js", self.scores()["lab_distinct"]["evidence"])
        (self.root / "learn/flag_twin.js").unlink()
        (self.lessons / "003-reuse.json").write_text(json.dumps({**lesson("mt_reuse"), "explain": {}, "keyIdea": ""}))
        self.assertIn("003-reuse.json", self.scores()["lab_distinct"]["evidence"])
        (self.lessons / "003-reuse.json").unlink()
        self.assertEqual(self.scores()["lab_distinct"]["score"], 9)
        for lab in ("flagnowhere", "sorter", ""):
            self.save(lesson(lab=lab))
            self.assertEqual(self.scores()["lab_distinct"]["score"], 0, lab)

    def test_readability_over_target_is_left_to_the_reviewer(self):
        hard = lesson()
        hard["explain"]["kid"] = ["Gravitational acceleration necessarily determines instantaneous velocity variation."]
        self.save(hard)
        code, out, err = self.run_cli()
        self.assertEqual(json.loads(out)["scores"]["readability"], rs.blank())
        self.assertIn("readability: over the rubric's target", err)
        self.assertEqual(code, 0)

    def test_missing_text_or_bad_shape_is_never_a_pass(self):
        self.save(lesson(explain={"kid": [], "adult": ["Let it roll."]}))
        self.assertEqual(self.scores()["readability"]["score"], 0)
        self.save(lesson(explain=None, lab=["flagown"]))
        code, out, _ = self.run_cli()
        self.assertEqual(code, 1)
        self.assertIn("check crashed", json.loads(out)["scores"]["lab_distinct"]["evidence"])

    def test_accessibility_needs_a_clean_finished_walk(self):
        cases = [(None, None), (walk(), 9), (walk(ok=False, axe=["color-contrast"]), 0), (walk(ok=False), None),
                 ({"ok": False, "id": "mt_own", "crash": "Timeout"}, None), ({"ok": True, "id": "mt_own"}, None),
                 ({"ok": False, "id": "mt_own", "crash": "Timeout", "desktop": {"axe": ["label"]}}, 0)]
        for result, want in cases:
            self.assertEqual(self.scores(walk_result=result)["accessibility"]["score"], want, result)
        (self.root / "learn/flag_own.js").write_text("VIS.reg('flagown', () => 0)")
        self.assertEqual(self.scores(walk_result=walk())["accessibility"]["score"], 0)

    def test_browser_result_for_another_lesson_is_refused(self):
        code, out, err = self.run_cli("--write", walk_result=walk("mt_other"))
        self.assertEqual((code, out), (2, ""))
        self.assertIn("mt_other", err)
        self.assertFalse(self.review.exists())

    def test_rerun_never_touches_filled_entries_unless_asked(self):
        self.run_cli("--write", walk_result=walk())
        review = json.loads(self.review.read_text())
        review["scores"]["no_filler"]["evidence"] += " I also read every sentence aloud."
        self.review.write_text(json.dumps(review))
        longer = lesson()
        longer["explain"]["kid"].append("Watch it go.")
        self.save(longer)
        _, _, err = self.run_cli("--write")
        self.assertEqual(json.loads(self.review.read_text())["scores"], review["scores"])
        self.assertIn("readability: kept the saved entry, but it measures differently now", err)
        self.run_cli("--write", "--refresh")
        self.assertNotEqual(json.loads(self.review.read_text())["scores"]["readability"], review["scores"]["readability"])

    def test_refresh_keeps_reviewer_work(self):
        self.run_cli("--write", walk_result=walk())
        review = json.loads(self.review.read_text())
        mine = {"score": 9, "evidence": "Checked against a named physics syllabus."}
        lowered = {**review["scores"]["lab_distinct"], "score": 6}
        review["scores"].update(accuracy=mine, lab_distinct=lowered, mobile=9)
        review.update(sources=["A named source"], northStar="Pillar 1")
        self.review.write_text(json.dumps(review))
        self.save(lesson(familyTip="Let's explore the ramp."))
        code, _, err = self.run_cli("--write", "--refresh")
        after = json.loads(self.review.read_text())
        self.assertEqual(code, 1)
        self.assertEqual((after["scores"]["accuracy"], after["scores"]["lab_distinct"]), (mine, lowered))
        self.assertEqual((after["sources"], after["northStar"]), (["A named source"], "Pillar 1"))
        self.assertEqual(after["scores"]["no_filler"]["score"], 0)
        self.assertEqual(after["scores"]["accessibility"], rs.blank(), "an old browser result is not reused")
        self.assertEqual(after["scores"]["mobile"], rs.blank())
        self.assertIn("mobile: dropped a malformed entry", err)

    def test_reviewer_entry_is_kept_but_flagged_when_the_gate_fails(self):
        mine = {"score": 9, "evidence": "Every sentence teaches something about the ramp."}
        self.review.write_text(json.dumps({"scores": {"no_filler": mine}, "sources": []}))
        self.save(lesson(familyTip="Let's explore the ramp."))
        code, out, err = self.run_cli()
        self.assertEqual((code, json.loads(out)["scores"]["no_filler"]), (1, mine))
        self.assertIn("no_filler: kept the saved entry, but Gate failed", err)

    def test_unusable_saved_review_is_not_overwritten(self):
        for junk in ("{not json", "[]", '{"scores": []}', '{"scores": {}, "sources": "one"}'):
            self.review.write_text(junk)
            self.assertEqual(self.run_cli("--write")[0], 2, junk)
            self.assertEqual(self.review.read_text(), junk)


if __name__ == "__main__":
    unittest.main()
