"""Wave 42 (3 Dec 2026): two new young topics, because the last six lessons were Learning to Learn 7-8, Personal & Social
6-7, Maths 16-18, Science 9-11 and English 11-14 (with Learning to Learn 7-8 before them), so young English and young
Maths were due, and the ranker holds no English topic for ages 2-11 without a lesson, while every young Maths topic it
still holds overlaps a lesson (checked on 3 Dec 2026: Reading and writing numbers to 120 ~ 'Reading and writing numbers
to 20', 'Number words to 100' and 'The three digits of a three-digit number'; Adding two two-digit numbers ~ 'Adding
within 100'; Sorting 2-D and 3-D shapes ~ '3-D shapes' and 'Sorting by colour, size and shape'). Both fill a gap,
checked against lesson titles, key ideas, adult text and labs on 3 Dec 2026:
- Seeing 4 and 5 at a glance: dot patterns and five frames (Maths, Counting & Cardinality 4-5): subitising up to 5,
  the Reception Early Learning Goal for Number (DfE Development Matters 2021, EYFS statutory framework 2024), including
  conceptual subitising: seeing 4 as 2 and 2 and 5 as 4 and 1 or 3 and 2 in dice and five-frame patterns (Clements 1999,
  'Subitizing: What is it? Why teach it?', Teaching Children Mathematics 5(7)). 'Seeing 1, 2 or 3 at a glance' (3-4)
  stops at three and says so ('at three and four, aim for 1, 2 and 3'); 'Numbers up to 10 into pairs' and 'Number
  bonds' split numbers by counting, not by recognising a pattern at a glance.
- Hearing the last sound in a word (English, Phonics & Word Reading 4-5): phoneme isolation of the final sound in
  spoken CVC words (CCSS RF.K.2d 'isolate and pronounce the initial, medial vowel, and final sounds (phonemes) in
  three-phoneme (CVC) words'), the last sound being heard, not the last letter (cake ends in /k/, not 'e'; bell ends in
  /l/ once, not twice), and not the same as rhyme (cat and dog share no ending; cat and hat share -at). 'Same first sound
  (alliteration)' (3-4) is the first sound only; 'Rhyming words' and 'Hearing rhyme in songs' match whole word endings;
  'Segmenting Words into Sounds' (4-7) splits a word into every sound in boxes for spelling and never asks for the
  final sound on its own."""
from dsl import T, U, C, P

CC = "Counting & Cardinality"
PWR = "Phonics & Word Reading"

# ---------------------------------------------------------------- Maths, ages 4-5 (Reception number)
T("y42_glance45", C, CC, "Seeing 4 and 5 at a glance: dot patterns and five frames", "4-5",
  "Say how many in a group of 4 or 5 without counting one by one (subitising up to 5): know the dice patterns for 4 and 5, see 4 as 2 and 2 and 5 as 4 and 1 or 3 and 2 (conceptual subitising), fill a five frame and see that a full frame is 5 and one empty box means 4, and know that a messy, scattered group is harder to see at a glance, so you count it, or move it into a pattern, to check",
  ["Says 4 or 5 for a dice pattern without counting",
   "Says how they saw it, such as 'two and two' or 'four and one more'",
   "Knows a full five frame is 5 and one gap is 4",
   "Moves a scattered group into a pattern to see how many"],
  "Hold up a dice or a hand of cards for a second. Can {{name}} say 'four' or 'five' without counting, and tell you how they saw it, such as 'two and two'?",
  [], [("ey_subitising", "h", "Seeing 4 and 5 at a glance builds on seeing 1, 2 or 3 at a glance, and spots 4 and 5 as small groups put together"),
       ("ey_count_five", "s", "Counting up to five is how they check what they saw at a glance")])

# ---------------------------------------------------------------- English, ages 4-5 (Reception phonics)
T("y42_last_sound", P, PWR, "Hearing the last sound in a word", "4-5",
  "Say a spoken word slowly and pick out its last sound (phoneme isolation of the final sound in CVC words): cat ends with /t/, sun ends with /n/; match pictures whose names end with the same sound (bus, dress, horse); know it is the last sound you hear, not the last letter (cake ends with /k/ because the e is silent, and bell ends with one /l/ sound), and that ending with the same sound is not the same as rhyming (cat and boat both end with /t/ but do not rhyme)",
  ["Says the last sound of a spoken CVC word, such as /g/ in dog",
   "Picks the picture that ends with the same sound",
   "Knows cake ends with /k/, not with the letter e",
   "Tells apart 'ends with the same sound' and 'rhymes'"],
  "Play 'I spy something that ends with /t/' at home. Can {{name}} find a cat, a hat or a coat, and then say the last sound of 'dog'?",
  [], [("y8_alliteration", "h", "Hearing the last sound uses the same careful listening as hearing the first sound, at the other end of the word"),
       ("y11_oral_blend", "s", "Blending spoken sounds shows that a word is made of separate sounds you can hear one by one")])

# ---------------------------------------------------------------- foundation edges: v1 topics that build on them
U("y42_glance45", "mt_s2mfRBoTal", "s", "Seeing 5 as 4 and 1 or 3 and 2 at a glance is the first picture of a number bond")
U("y42_last_sound", "mt_BhYJZUsErp", "s", "Hearing the last sound on its own comes before splitting a whole word into all of its sounds")
