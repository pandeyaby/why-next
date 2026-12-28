"""Wave 105 (28 Dec 2026): one new topic, Learning to Learn (ages 6-7): check a claim by trying it.
The last run (25 Dec evening) built Personal & Social and Science, and recent waves were mostly ages 3-6, so this run
takes Learning to Learn for ages 6-7 plus an older band (11-14) for even coverage. The second lesson is the existing v1
topic 'Designing probability simulations' (Maths 12-14, mt_N5Z8QsGHMW).
A first idea, 'A map shows where things are, from above' (Maths 5-7), was dropped before commit: 'Looking from above:
bird's-eye view' (4-5) already teaches that a plan is a picture from the top and its lab ends with 'Read the plan'.
Checked against lesson titles, key ideas, kid text and labs on 28 Dec 2026:
- Sounds right? Try it and see (Learning to Learn 6-7): 'Sure or not sure yet?' (5-6) rates confidence before checking
  an answer; 'Who knows? Ask the one who saw it' (4-5) picks a reliable person; 'Simple tests and experiments' (5-7,
  Science) changes one thing to answer a question; 'Guessing how many, then counting' (3-4) checks a guess by counting.
  None takes a claim someone else makes, predicts, and tests it by trying, or shows that a claim that sounds right can
  still be wrong. North Star pillar 2: epistemic independence.
  DfE Development Matters 2021, Mathematics, Reception: compare quantities and solve problems.
"""
from dsl import T, M

LL = "Learning to Learn"

# ---------------------------------------------------------------- Learning to Learn, ages 6-7 (test a claim)
T("y105_tryit", M, LL, "Sounds right? Try it and see", "6-7",
  "Someone can say something that sounds right but is not true. Before you believe a claim, you can try it and see. Say what you think will happen, then test it: pour, count, weigh or look. If the test does not match the claim, the claim is wrong, even if it sounded sure. One test can settle a claim about all of something: one spoon that sinks shows that not all spoons float (claim, test, check, true, false, predict; DfE Development Matters 2021 Mathematics Reception).",
  ["Says that a claim can sound right and still be wrong",
   "Predicts what a test will show before trying it",
   "Tests a claim by pouring, counting, weighing or looking",
   "Uses the result to say whether the claim is true or false"],
  "Say a claim to {{name}}, such as 'The tall cup holds more than the wide cup.' Ask, 'How could we find out?' Try it together and ask, 'Was the claim right?'",
  [], [("y103_sure", "s", "Saying whether you are sure comes before testing someone else's claim by trying it")])
