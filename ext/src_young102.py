"""Wave 102 (25 Dec 2026, early run): two new topics aged 4-6, Maths and English. The previous run built Learning to
Learn and Personal & Social, and the run before built Science and English, so Maths is the most overdue subject; English
has far fewer lessons than Science. Both are aged 2-11. Every young v1 Maths and English topic without a lesson is built
or left as an overlap, so both are new.
Checked against lesson titles, key ideas, kid text and labs on 25 Dec 2026:
- Will it happen? Will, might or won't (Maths 5-6): 'Likelihood Language' (9-10, a 0 to 1 scale), 'Simple Chance
  Experiments' (9-10, repeated trials) and 'Equally Likely Outcomes' (9-10). No lesson for under-9s talks about chance.
  Australian Curriculum v8.4 ACMSP024 (Year 1): outcomes of familiar events described as 'will happen', 'won't happen'
  or 'might happen'.
- nk words: bank, pink and sunk (English 4-6): 'Consonant Digraphs' (4+, ng in ring) teaches one sound from two letters;
  no lesson teaches that n before k says the ng sound while k still says its own. National curriculum in England,
  English Appendix 1, Year 1: the ng sound spelt n before k (bank, think, honk, sunk).
"""
from dsl import T, M, L

PR, PH = "Probability", "Phonics & Word Reading"

# ---------------------------------------------------------------- Maths, ages 5-6 (chance words)
T("y102_might", L, PR, "Will it happen? Will, might or won't", "5-6",
  "Say whether something will happen, might happen or won't happen. A bag with only red balls will give a red ball. A bag with no red balls won't. A bag with some red and some blue might: you cannot know before you look. Might still counts when there is only one red ball among many blue ones (chance, will, might, won't, certain, possible, impossible; Australian Curriculum v8.4 ACMSP024).",
  ["Says will, might or won't for everyday events",
   "Looks at everything in a bag before saying which word fits",
   "Knows that might can happen or not happen",
   "Does not say won't just because something is rare"],
  "Put two spoons and one fork in a bag with {{name}}. Ask, 'Will you pull out a spoon, might you, or won't you?' Take turns to change what is in the bag.",
  [], [("mt_8-POYyg7GJ", "s", "Saying what you think will happen next comes before saying whether it will, might or won't")])

# ---------------------------------------------------------------- English, ages 4-6 (nk)
T("y102_nk", L, PH, "nk words: bank, pink and sunk", "4-6",
  "In words such as bank, pink, honk and sunk, the letter n says the ng sound you hear in ring, and then k says its own sound. So pink has four letters and four sounds: p, i, ng, k. The sound is never spelled ng before k (phonics, grapheme, phoneme, ng, nk, blend the sounds, word family; National curriculum in England, English Appendix 1, Year 1).",
  ["Reads words ending in nk: bank, pink, honk, sunk",
   "Hears two sounds at the end of pink: ng then k",
   "Spells the ng sound with n when k comes next",
   "Tells sing and sink apart"],
  "Say 'sing' then 'sink' slowly with {{name}} and listen for the k click at the end. Hunt for nk words at home: sink, drink, pink, think.",
  [], [("mt_9-OHslmt1g", "s", "Knowing that ng makes one sound comes before hearing that n makes that sound before k")])
