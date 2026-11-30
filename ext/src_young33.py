"""Wave 33 (30 Nov 2026): one new young Learning to Learn topic, because English and Learning to Learn were due (the
last runs built Science, Personal & Social and Maths) and every young v1 Learning to Learn topic without a lesson already
overlaps an existing lesson. It fills a gap, checked against lesson titles, key ideas, kid text and labs on 30 Nov 2026:
- Does my answer make sense? (Learning to Learn 6-7): 'Checking Your Own Work' (5-6) is recounting, reading back and
  checking a sum another way with counters; 'Feeling of not understanding' (6-7) is the 'huh?' feeling while reading;
  'What is this question asking me?' (7-9) is reading a word question twice; 'Guessing how many, then counting' and
  'Estimating by rounding' are estimates before counting or calculating. No lesson teaches sense-making: judging whether
  an answer could be true before trusting it, using quick rules that need no new sum: adding gives more and taking away
  gives fewer; a part cannot be more than the whole; ask 'could that be true in real life?'; and some questions cannot
  be answered from the story at all, so say so instead of using the numbers anyway (the 'age of the captain' problem).
  The misconception it targets is that an answer must be right because you used all the numbers and did a sum (the
  suspension of sense-making). IREM de Grenoble (1980) 'L'age du capitaine'; Reusser (1988) Problem solving beyond the
  logic of things; Verschaffel, Greer and De Corte (2000) Making Sense of Word Problems; EEF (2021) Metacognition and
  Self-regulated Learning guidance report (monitoring); NC England (2013) Mathematics aims (reason mathematically) and
  Y2 ('check calculations')."""
from dsl import T, M

LL = "Learning to Learn"

# ---------------------------------------------------------------- Learning to Learn, ages 6-7 (sense-making)
T("y33_makes_sense", M, LL, "Does my answer make sense?", "6-7",
  "Stop and ask 'does my answer make sense?' before you trust it, using quick checks that need no new sum: adding gives more and taking away gives fewer, so 9 take away 4 cannot be 13; a part cannot be more than the whole, so 13 of 10 children cannot wear hats; ask 'could that be true in real life?', so a dog does not have 40 legs; and some questions cannot be answered from the story, so say 'the story does not tell us' instead of using the numbers anyway. Doing a sum with all the numbers does not make an answer right",
  ["Says whether an answer should be more or fewer than the start, and spots one that goes the wrong way",
   "Spots a part that is more than the whole and says it cannot be right",
   "Asks 'could that be true in real life?' and rejects an impossible answer",
   "Says 'the story does not tell us' for a question that cannot be answered from the numbers"],
  "When {{name}} answers a sum or a story question, ask 'Does that make sense? Should it be more or fewer?' Now and then, ask a silly one, like 'There are 5 ducks and 3 frogs. How old is the farmer?', and praise {{name}} for saying the story does not tell us.",
  [], [("mt_8dstvf-KKb", "s", "Looking back at finished work comes before asking whether an answer could be true"),
       ("mt_VAWV_l7J0D", "s", "Knowing whether more come or some go away in a story is the first sense check")])
