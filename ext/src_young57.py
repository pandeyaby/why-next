"""Wave 57 (7 Dec 2026): two new young topics, because the last six lessons were Maths 4-5, Learning to Learn 9-11,
English 4-6, Science 12-14, Maths 10-11 and Personal & Social 8-10, so English and Learning to Learn were due by
rotation, with ages 2-4 and 5-7 due, and the ranker holds no young English or Learning to Learn topic without a lesson
(every v1 one is built or marked skipped as an overlap).
Checked against lesson titles, key ideas, kid text and labs on 7 Dec 2026:
- Tall, small and tail letters (English, Handwriting & Transcription 4-7): lower-case letters come in three sizes on
  the writing lines. Small letters (a, c, e, i, m, n, o, r, s, u, v, w, x, z) sit on the base line and reach the dashed
  middle line; tall letters (b, d, f, h, k, l and t, which is a little shorter) go up to the top line; tail letters
  (g, j, p, q, y) sit on the base line and drop a tail below it. Every letter's body sits on the base line, and size
  changes the letter: n with a tall stick is h, a with a tall stick is d, a with a tail is q, v with a tail is y.
  England's National Curriculum Year 2: 'form lower-case letters of the correct size relative to one another'; Year 1
  'begin to form lower-case letters in the correct direction'; DfE Development Matters 2021 and the EYFS ELG Writing:
  'write recognisable letters, most of which are correctly formed'. 'Letter Formation Families' (5-6) groups letters
  by the first pencil move and says the family is not set by height; 'Forming Capital Letters' (5-6) says capitals
  are all tall; 'Joining Letters' (6-10) keeps ascenders in proportion when joining; 'Sitting and holding a pencil'
  and 'Pre-writing shapes' are posture and strokes. No lesson teaches the three lower-case sizes on the lines.
- Finding every way: keep one, change the other (Learning to Learn 6-8): to find all the ways (all the outfits from
  3 tops and 2 shorts, all the ice creams), work in order: keep one thing the same and change the other through every
  choice, then move to the next, so nothing is missed or made twice; guessing at random repeats some and misses
  others, and 'I can't think of any more' does not mean you have them all; red top with blue shorts is the same outfit
  however you say it; and the same keep-one, change-the-other order works when you search (shelf by shelf) or check.
  English (1991, Educational Studies in Mathematics 22, 451-474): 50 children aged 4-10 dressing toy bears moved from
  random picks to the 'odometer' strategy (hold one item constant, vary the other); English (1993, JRME 24, 255-273);
  NRICH 'working systematically'. 'Same and different' compares two things; 'Checking Your Own Work' looks back;
  'Making a simple plan for play' plans a build; v1 'Systematic Listing' (10-11) is skipped as an overlap of the algebra
  lesson 'Equations with Two Unknowns' (listing x, y pairs). No lesson teaches a young child to work in order to find
  every combination."""
from dsl import T, U, P, M

HT = "Handwriting & Transcription"
LL = "Learning to Learn"

# ---------------------------------------------------------------- English, ages 4-7 (letter sizes on the lines)
T("y57_tall_small_tail", P, HT, "Tall, small and tail letters", "4-7",
  "Write lower-case letters at the right size on the writing lines: small letters (a, c, e, i, m, n, o, r, s, u, v, w, x, z) sit on the base line and reach the dashed middle line; tall letters (b, d, f, h, k, l, and t, which is a little shorter) go up to the top line; tail letters (g, j, p, q, y) sit on the base line and hang a tail below it; every letter's body sits on the base line, never floating above it; and size changes the letter, so n with a tall stick is h, a with a tall stick is d, a with a tail is q and v with a tail is y. England's National Curriculum Year 2: 'form lower-case letters of the correct size relative to one another'; DfE Development Matters 2021 and EYFS ELG Writing: 'write recognisable letters, most of which are correctly formed'",
  ["Sorts lower-case letters into tall, small and tail letters, including d (tall, though it starts like c) and y (a tail letter)",
   "Writes a short word with every letter's body sitting on the base line and tails hanging below it",
   "Says why h and n, or d and a, must be different heights: the tall stick changes the letter",
   "Spots a letter written the wrong size in a word and says how to fix it"],
  "On lined paper, write 'dog' and ask {{name}} which letter is tall, which is small and which has a tail. Then write h with a short stick and ask: 'Is that h, or n?'",
  [], [("mt_WBfj79OqXz", "s", "Sitting well and holding the pencil comes before controlling how tall each letter is"),
       ("y26_prewriting", "s", "The straight lines and circles of pre-writing shapes are the sticks and bodies that tall, small and tail letters are made of")])

# ---------------------------------------------------------------- foundation edge: the v1 topic that builds on it
U("y57_tall_small_tail", "mt_02DH7sGXCi", "s", "Joined handwriting keeps tall letters, small letters and tails in proportion, so the three sizes come first")

# ---------------------------------------------------------------- Learning to Learn, ages 6-8 (working systematically)
T("y57_every_way", M, LL, "Finding every way: keep one, change the other", "6-8",
  "Find all the ways to make something (all the outfits from 3 tops and 2 pairs of shorts, all the ice creams from 2 cones and 3 flavours) by working in order: keep one thing the same and change the other through every choice, then move on to the next one, so nothing is missed and nothing is made twice; know that random guessing repeats some ways and misses others, and that 'I can't think of any more' does not mean all are found; know that the same two things in a different order (red top and blue shorts, blue shorts and red top) are the same way, not a new one; check that the ways line up in rows with none missing; and use the same keep-one, change-the-other order to search or check without missing a place (English 1991, Educational Studies in Mathematics 22: children aged 4-10 moved from random choices to the odometer strategy of holding one item constant; NRICH 'working systematically')",
  ["Finds all 6 outfits from 3 tops and 2 pairs of shorts by keeping one top and changing the shorts",
   "Spots a repeated way and a missing way in a muddled list",
   "Explains that swapping the order of the same two things does not make a new way",
   "Uses the same order to search shelf by shelf without looking in one place twice"],
  "Put out 2 cups and 3 spoons of different colours. Ask {{name}} to make every cup-and-spoon pair. Do they keep one cup and change the spoon? How do they know they have them all?",
  [], [("y25_same_different", "s", "Telling two outfits apart one part at a time is how a child sees whether a way is new or a repeat"),
       ("mt_8dstvf-KKb", "s", "Checking a list of ways for gaps and repeats builds on looking back over your own work")])
