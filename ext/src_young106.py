"""Wave 106 (29 Dec 2026): one new topic, English (ages 8-9): where the focusing adverb "only" goes changes the meaning.
English was the one subject missing from the last six lessons, and ages 7-11 had just 2 of the last 24. Every unbuilt
young v1 English topic is skipped as an overlap. v1 has Grammar & Punctuation cluster summaries at ages 5-10, so the
topic sits in English Thinking at age 8 (reading how one small word limits what a sentence says).
Checked against lesson titles, key ideas, kid text and labs on 29 Dec 2026:
- Where you put "only" changes the meaning (English 8-9): 'Commas to avoid ambiguity' (809, flagambig, 9-10) moves or adds
  commas; 'Pronouns for clarity' (238, flagpron) links a pronoun to the noun it names; "Author's word choices" (237,
  flagauth) swaps words to change the feeling; 'Fronted Adverbials and Commas' (298) moves a fronted adverbial without
  making it limit another part; 'Which ball? Size and colour words that say which one' (4-5) picks one object with
  describing words; 'Always, sometimes or never? Testing a maths claim' (1098, flagclaim) tests maths rules with
  counterexamples. None moves a focusing adverb between the subject, the object and the adverbial of time, or shows
  which events the sentence then rules out. North Star pillars 1 and 2.
  DfE (2013) National Curriculum in England, English, lower KS2 (Years 3-4): reading, identify how language, structure,
  and presentation contribute to meaning; writing, use conjunctions, adverbs and prepositions to express time and cause.
"""
from dsl import T, L

ET = "English Thinking"

T("y106_move_only", L, ET, 'Where you put "only" changes the meaning', "8-9",
  "The focusing adverb only means 'this and no others'. Where you put it decides which alternatives a sentence rules out. Only Leo fed the cat on Monday: no other person did. Leo fed only the cat on Monday: Leo fed no other animal then. Leo fed the cat only on Monday: Leo fed the cat on no other day. The same words in a different place can make a true sentence false or a false one true. For the clearest writing, put only right before the part it limits, and check the sentence against every part of the record. In speech, only is often put before the verb, where the reader's stress can leave the meaning unclear (focusing adverb, subject, object, adverbial of time, ambiguity; DfE 2013 National Curriculum English, Years 3 and 4, reading: identifying how language, structure, and presentation contribute to meaning).",
  ["Says what a sentence rules out when only is before the subject, the object or the adverbial of time",
   "Moves only to match a record of who did what and when",
   "Finds an event that makes a sentence with only false",
   "Checks a claim that moving only keeps the meaning the same"],
  "Write on paper: 'Grandad made soup on Sunday.' Move the word 'only' to different places and ask {{name}} what each sentence rules out. Then {{name}} can set a puzzle from your family's day for you to read.",
  [], [("mt_QB4qIGJIIj", "s", "Seeing that a writer's choice of words changes meaning comes before seeing that the place of one small word changes it")])
