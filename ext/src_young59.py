"""Wave 59 (7 Dec 2026): one new young topic, because the last six lessons were Maths 10-11, Personal & Social 8-10,
English 4-7, Learning to Learn 6-8, Personal & Social 3-4 and Science 12-13, so English and Maths or Learning to Learn
were due by rotation, with ages 5-7 due. Every English group for ages 5-8 already has a v1 cluster summary (a new ext
topic there fails ext/build.py with a cluster clash) and every unbuilt v1 English, Maths and Learning to Learn topic
for ages 2-11 is built or skipped as an overlap, so this is a Learning to Learn topic.
Checked against lesson titles, key ideas, kid text and labs on 7 Dec 2026:
- Guess, then check: how much will I remember? (Learning to Learn 5-7): before learning something, guess how many you
  will remember; then find out by testing yourself (cover it and try), not by looking at it again; most people, and
  most young children, guess too many, so feeling sure is not the same as knowing; practise the ones you got wrong,
  not the ones you already know; and use your last score to make the next guess. Flavell, Friedrichs and Hoyt (1970,
  Cognitive Psychology 1, 324-340): over half of children aged about 4-6 predicted they could recall all 10 pictures
  in a series, fewer than a quarter of children aged 7-10 did, and predicted span was above actual span at every age;
  Lipko, Dunlosky and Merriman (2009, Journal of Experimental Child Psychology 103, 152-166): preschoolers predicted
  they would recall about 8 of 10 pictures and recalled about 4, and stayed overconfident across trials; Markman (1973)
  and later studies: kindergartners' predictions improve with prompts and feedback. 'Knowing what you don't know'
  (14-16, flagcalib) is confidence calibration on answers (70% sure, right 70% of the time); 'Finding Knowledge Gaps'
  (11+) colours topic parts solid, shaky or gap; 'Feeling of not understanding' (6-7) is noticing a sentence that does
  not make sense; 'A quick look back at yesterday' (6-8) is a short recall quiz at the start of a lesson; 'Noticing
  when something is tricky' (4-5) and 'Checking Your Own Work' (5-6) are about the task, not memory. No lesson for ages
  2-11 teaches predicting how much you will remember and checking the guess."""
from dsl import T, M

LL = "Learning to Learn"

# ---------------------------------------------------------------- Learning to Learn, ages 5-7 (predicting your own memory)
T("y59_guess_check", M, LL, "Guess, then check: how much will I remember?", "5-7",
  "Before learning a set of things (pictures, words, spellings), guess how many you will remember, then find out by testing yourself: cover them and try, rather than looking at them again; know that most people, and most young children, guess too many (Flavell, Friedrichs and Hoyt 1970: over half of children aged about 4-6 said they could remember all 10 pictures; Lipko, Dunlosky and Merriman 2009: preschoolers guessed about 8 of 10 and remembered about 4), so feeling sure is not the same as knowing; after a test, practise the ones you got wrong, not the ones you already know; and use your last score to make your next guess closer.",
  ["Guesses how many of 6 pictures they will remember, then tests themselves and compares the guess with the score",
   "Says that covering and trying shows whether you know something, and reading it again only makes it feel known",
   "Finds the cards they felt sure about but got wrong, and practises the ones they missed",
   "Uses the last score to make a closer guess next time"],
  "Put 6 small toys on a tray. Before {{name}} looks, ask: 'How many will you remember?' Look for 20 seconds, cover them, and let {{name}} name them. Compare the guess with the score, then ask: 'What will you guess next time?'",
  [], [("ey_tricky", "s", "Noticing that something is tricky comes before noticing that you remember less than you thought"),
       ("ey_practice", "s", "Knowing that practice makes you better is why a child practises the ones they got wrong"),
       ("mt_8dstvf-KKb", "s", "Checking your own work is the habit; testing yourself is checking what your memory really holds")])
