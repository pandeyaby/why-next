"""Wave 68 (10 Dec 2026): two new topics for ages 8-11, because the last six lessons were English 3-4, Personal & Social
13-14, Learning to Learn 9-10, Science 6-7 and Science 15-17 (with Science 4-6 and Maths 8-9 before them), so Maths and
English were next by rotation and the 15-17 lesson used the last run's one older slot, so this run builds two lessons
aged 2-11. The ranker holds no English topic for ages 2-11 without a lesson, and every young v1 Maths topic it still
holds overlaps a built lesson (checked on 10 Dec 2026: 'Numbers on a number line', the '(age 8+)' and '(age 9+)'
duplicates, 'Degrees and turns' ~ 'Types of angles', 'Multiplying by Tens' ~ 'Mental multiplication and division',
'Perimeter (age 10+)' ~ 'Perimeters of polygons'; young ext ideas checked and already taught: five and a bit ~ 'Showing
numbers on fingers', board-game hops ~ 'Counting on to add', days of the week ~ 'Days, Weeks, Months & Years'). v1 has
Maths cluster summaries for every domain at ages 5 to 10 except Algebra (10 only), and English Phonics & Word Reading
summaries at 5 to 7 only, so the new topics are Algebra at age 9 and Phonics & Word Reading at age 8. Both were checked
against lesson titles, key ideas, adult text and labs on 10 Dec 2026:
- Function machines: one step and two steps, forwards and backwards (Maths, Algebra 9-11): an input goes into a machine,
  each operation is done in order and the result is the output; two-step machines must be followed in order (x 2 then
  + 1 is not + 1 then x 2); to find the input from the output, work backwards, undoing the last step first with its
  inverse operation; one input-output pair is not enough to find a rule, so test every pair (2 -> 5 fits + 3 and x 2 + 1).
  NC 2013 Year 6 algebra ('use simple formulae', 'express missing number problems algebraically'); White Rose Maths
  Year 6 Algebra ('1-step function machines', '2-step function machines', 'Find a rule'). 'Using inverse operations'
  (11-12) has no lab and checks single sums; 'Inverse: addition undoes subtraction' (6-7) is one step with + and -;
  'Describing rules and patterns' (8-9) is about testing rules for everyday events; 'What makes a function' (13-15) is
  one output for each input on graphs. No lesson has a function machine, a two-step order or undoing in reverse order.
- Homographs: same spelling, different sound (English, Phonics & Word Reading 8-9): some words are spelt the same but
  said two ways, with two meanings, so a reader must use the rest of the sentence to choose the sound and self-correct
  if it does not make sense (a tear in your eye, a tear in your coat; wind, bow, live, read, lead, close); in many
  two-syllable pairs the noun is stressed on the first syllable and the verb on the second (a REcord, to reCORD;
  a PREsent, to preSENT; an OBject, to obJECT); homographs are not homophones, which sound the same but are spelt
  differently. CCSS RF.3.4c and RF.4.4c ('use context to confirm or self-correct word recognition and understanding,
  rereading as necessary'); NC 2013 Years 3-4 reading ('check that the text makes sense ... explaining the meaning of
  words in context'); Cambridge Dictionary pronunciations. 'Homophones' (7-9) and 'Homophones (age 9+)' choose a
  spelling for a sound; 'Words with two meanings: bat, bark and duck' (4-5) keeps the same sound; 'Syllables' splits
  words but never moves the stress; 'Decoding unfamiliar words' sounds out new words. No lesson changes how a word is
  said from its context or teaches noun-verb stress pairs."""
from dsl import T, P, L

ALG = "Algebra"
PWR = "Phonics & Word Reading"

# ---------------------------------------------------------------- Maths, ages 9-11 (function machines)
T("y68_function_machine", P, ALG, "Function machines: one step and two steps, forwards and backwards", "9-11",
  "Use function machines: an input goes in, each operation is done in order, and what comes out is the output (input 4 -> x 3 -> output 12); in a two-step machine do the steps in the order they come, because the order changes the answer (4 -> x 2 -> + 1 gives 9, but 4 -> + 1 -> x 2 gives 10); to find the input from an output, work backwards, undoing the last step first with its inverse operation (+ is undone by -, x by ÷), so output 15 from x 2 then + 1 goes back through - 1 to 14 and ÷ 2 to 7, and then check by running 7 forwards; to find an unknown rule, test it on every input-output pair, because one pair fits many rules (2 -> 5 fits + 3 and also x 2 + 1, but 4 -> 9 rules out + 3) (DfE 2013 National Curriculum Year 6 algebra: use simple formulae, express missing number problems algebraically; White Rose Maths Year 6 Algebra: one-step and two-step function machines, find a rule).",
  ["Finds the output of a one-step and a two-step function machine, doing the steps in order",
   "Says that swapping the two steps of a machine can change the output, and shows it with an example",
   "Finds the input from the output by undoing the last step first with the inverse operation, then checks forwards",
   "Tests a rule against every input-output pair and rejects a rule that fits only one"],
  "Play 'my secret machine' with {{name}}: think of a two-step rule, such as 'double it, then add 1'. {{name}} says a number in and you say what comes out. After three goes, can {{name}} guess your rule, and then tell you what number went in to get 21?",
  [], [("mt_GDG9_SZmsO", "s", "Seeing division as an unknown-factor multiplication comes before undoing a x step with ÷ in a function machine"),
       ("mt_ehGS_uVSJv", "s", "Knowing that addition undoes subtraction comes before undoing each step of a two-step machine"),
       ("mt_hbe_kdE_7C", "s", "Testing a rule on new cases comes before checking a machine's rule against every input-output pair")])

# ---------------------------------------------------------------- English, ages 8-9 (homographs)
T("y68_homographs", L, PWR, "Homographs: same spelling, different sound", "8-9",
  "Read homographs: words that are spelt the same but said in two ways, with two different meanings, such as tear (a tear in your eye rhymes with ear; a tear in your coat rhymes with air), wind (the wind blows; wind up a toy), bow (take a bow; a bow in your hair), live (I live here; a live show), read (I read now; I read it yesterday) and lead (lead the way; a lead pencil); the word on its own does not tell you which sound to say, so read on to the end of the sentence, use the other words as clues, and if what you said does not make sense, go back and try the other sound (self-correct); in many two-syllable pairs the noun is stressed on the first syllable and the verb on the second (a REcord, to reCORD; a PREsent, to preSENT; an OBject, to obJECT; the DEsert, to deSERT); homographs are not homophones, which sound the same but are spelt differently, like sea and see (CCSS RF.3.4c and RF.4.4c: use context to confirm or self-correct word recognition, rereading as necessary; DfE 2013 National Curriculum Years 3-4 reading: check that the text makes sense and explain the meaning of words in context; Cambridge Dictionary pronunciations).",
  ["Reads tear, wind, bow, live and lead aloud with the right sound for the sentence they are in",
   "Rereads and self-corrects when the first sound they chose does not make sense",
   "Moves the stress for noun and verb pairs: a REcord and to reCORD, a PREsent and to preSENT",
   "Tells homographs (same spelling, two sounds) from homophones (same sound, two spellings)"],
  "Write 'The wind made me wind my scarf round twice' for {{name}} to read aloud. Did both winds sound the same? Then try 'I will present you with a present.' Which present is the thing, and which is the doing word?",
  [], [("mt_kVzAFMuFc4", "h", "Splitting a word into syllables comes before choosing which syllable to stress, as in REcord and reCORD"),
       ("y37_two_meanings", "s", "Knowing that one word can have two meanings comes before words that also change their sound"),
       ("mt_37QCuGOxFe", "s", "Homophones (same sound, different spelling) are the mirror image of homographs (same spelling, different sound)")])
