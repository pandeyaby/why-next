"""Wave 96 (18 Dec 2026, ~6 PM run): two new topics aged 3-5, English 3-4 and Personal & Social 4-5. The ~noon run built
Science 17-18 and Maths 8-9, so English and Personal & Social are due by rotation, and both lessons are aged 2-11 (the
last six lessons are 5 of 6 ages 2-11; none 16-18 this run). Every young v1 English and Personal & Social topic without a
lesson is built or skipped as an overlap, so both are new.
Checked against lesson titles, key ideas, kid text and labs on 18 Dec 2026:
- How many words? One clap for each word (English 3-4): 'Syllables' (5-6: clap the beats inside one word), 'Putting two
  words together' (2-3), 'Spaces Between Words' (4-6: written finger spaces), 'Saying Sentences Before Writing Them'
  (5-6: count words on fingers before writing), 'Oral blending', 'Hearing the beat in songs' and 'Understanding print'.
  No lesson teaches spoken word awareness for young children: a sentence is made of separate words, clap once for each
  word, little words like 'a', 'the' and 'is' count too, a long word like butterfly is still one word (one clap, not
  three), and words are not the same as beats or sounds. DfE (2021) Development Matters, Literacy 3-4; Letters and
  Sounds Phase 1; Tunmer, Bowey and Grieve (1983) on word awareness.
- On the stairs: hold the rail, one step at a time (Personal & Social 4-5): 'Rules that keep us safe' (3-4: walk inside,
  hold hands by the road), 'Fire safety: get out and stay out', 'Tidying up and helping out' (toys on the floor),
  'Getting dressed by myself' and 'Playing safely at the playground'. No lesson teaches stair safety: hold the handrail,
  one step at a time, walk not run or jump, no pushing, keep toys and bags off the steps, sit down and bump down on
  your bottom if you feel wobbly or your hands are full. RoSPA and CAPT home safety advice; DfE EYFS 2021.
"""
from dsl import T, U, L, P

SL, RDM = "Speaking & Listening", "Responsible Decision-Making"

# ---------------------------------------------------------------- English, ages 3-4 (spoken word awareness)
T("y96_clap_words", L, SL, "How many words? One clap for each word", "3-4",
  "Listen to a sentence and hear that it is made of separate words: clap once for each word you say, like the / dog / runs, three claps for three words; little words like a, the, is and to are words too, so they get a clap; a long word like butterfly or elephant is still one word, so it gets one clap, not one clap for each beat; counting words is not the same as clapping the beats (syllables) inside a word or hearing its sounds; say the sentence slowly and clap as you say each word (word, sentence, clap, word awareness; DfE Development Matters 2021 Literacy 3-4; Letters and Sounds Phase 1; Tunmer, Bowey and Grieve 1983).",
  ["Claps once for each word in a short spoken sentence",
   "Counts little words like a, the and is as words",
   "Gives a long word like butterfly one clap, not one for each beat",
   "Says how many words are in a sentence of two to five words"],
  "Say a short sentence slowly, like 'The cat is sleeping', and clap once for each word with {{name}}. Then try 'butterfly' on its own and ask, 'Is that one word or three?'",
  [], [("y29_two_words", "s", "Joining two words together helps hear that talking is made of separate words")])
U("y96_clap_words", "mt_UvNrOXny1i", "s", "Hearing the separate words in a sentence comes before clapping the beats inside a word")

# ---------------------------------------------------------------- Personal & Social, ages 4-5 (stair safety)
T("y96_stairs", P, RDM, "On the stairs: hold the rail, one step at a time", "4-5",
  "Use the stairs safely: hold the handrail with one hand, take one step at a time, and walk, never run, jump or slide down; do not push or play on the stairs; keep toys, bags and shoes off the steps so nobody trips; going down, look at the steps, and if you feel wobbly, are carrying something, or the steps are steep, sit down and bump down on your bottom, one step at a time; hold a grown-up's hand if there is no rail (stairs, steps, handrail, one step at a time, walk; RoSPA and CAPT home safety advice; DfE EYFS 2021 managing self and keeping safe).",
  ["Holds the handrail and takes one step at a time on the stairs",
   "Walks on the stairs and does not run, jump, slide or push",
   "Keeps toys, bags and shoes off the steps",
   "Sits and bumps down on the bottom when wobbly, carrying something, or on steep steps"],
  "On the stairs at home, ask {{name}} to show you the safe way: hold the rail, one step at a time. Ask, 'What do we do if our hands are full?'",
  [], [("ey_safety_rules", "s", "Knowing that some rules keep us safe helps follow the rules for using stairs")])
U("y96_stairs", "mt_q3vRl4dddK", "s", "Using the stairs safely, holding the rail and taking one step at a time, comes before wider everyday safety awareness")
