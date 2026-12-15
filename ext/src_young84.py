"""Wave 84 (14-15 Dec 2026, ~11:57 PM run): one new young English topic aged 3-4. The last four lessons were Maths
7-9 (Venn and Carroll diagrams), Maths 14-16 (Loci), Personal & Social 8-9 (ice safety) and Learning to Learn 8-9
(neuroplasticity), so English and Science were next by rotation, and the ~6 PM run noted that ages 2-4 were not
served and should come first. Every young v1 English topic without a lesson overlaps one that has a lesson (the v1
'Pronouns', 6-7, was skipped as a near-duplicate of 'Pronouns for clarity'), so this is an ext topic in a domain
whose ext summary exists (Speaking & Listening 3). This run's Science lesson is the v1 topic 'Moments, Pressure &
Hooke's Law' (12-14), which needs no new topic. Checked against lesson titles, key ideas, kid text and labs on
14 Dec 2026:
- He, she and they: talking about other people (English, Speaking & Listening 3-4): 'I, me, my and you: words for
  who is talking' (3-4, flag lab of its own) is first and second person only (the speaker and the listener);
  'Pronouns for clarity' (7-9) swaps a noun for a pronoun in writing so the reader knows who is meant, and covers
  -self words; 'Grammar Terms: Pronouns and Determiners' (8) names word classes; 'Putting two words together' (2-3)
  and 'Talking about what happened: went, not goed' (4-5) are other early grammar. No lesson teaches the spoken
  third-person pronouns a 3 or 4-year-old is still sorting out: he for a boy or man and she for a girl or woman
  once you know who you mean; they for two or more people (and for one person when you do not know who it is);
  it for a thing or an animal; the doing form before the doing word (he, she, they: 'He is jumping') and the
  other form after it or after to, with and for (him, her, them: 'Give it to him'), so 'Her did it' and 'Him is
  my friend' become 'She did it' and 'He is my friend'; and his, her and their for what belongs to someone.
  Approximate ages of acquisition: he and she around 31-34 months, they, them, his and her around 35-40 months,
  him and their around 41-46 months (Haas and Owens 1985, adapted in clinical tables with Huxley 1970, Morehead and
  Ingram 1973, Waterman and Schatz 1982, Wells 1985). Using the object form as the subject ('her did it', 'him is
  my friend') is a common, typical case error at 3 (Rispoli 1998, 'Patterns of pronoun case error', Journal of Child Language, 1998, which found her-for-she errors especially frequent; Rispoli 1994, Journal of Child Language 21: 157-172, 12 children recorded monthly from 1;0 to 3;0).
  English personal pronouns carry four features: person, number, gender and case (Fitzgerald 2020, Perspectives
  of the ASHA Special Interest Groups 5(1): 55-66). DfE Development Matters 2021, 3 and 4 year olds,
  Communication and Language: use longer sentences of four to six words; may still have problems with grammar.
  Recasting (saying the child's sentence back the right way) rather than correcting is the usual advice."""
from dsl import T, U, L

SL = "Speaking & Listening"

# ---------------------------------------------------------------- English, ages 3-4 (third-person pronouns in talk)
T("y84_he_she_they", L, SL, "He, she and they: talking about other people", "3-4",
  "Use the spoken third-person pronouns when talking about other people and things: once everyone knows who you mean, say he for a boy or a man and she for a girl or a woman instead of saying the name again ('Sam is hungry. He wants toast.'); say they for two or more people ('Mia and Zak are playing. They are building a tower.') and also for one person when you do not know who it is ('Someone left a coat. They will be cold.'); say it for a thing or an animal; use the doing form before the doing word (he, she, they: 'He is jumping') and the other form after it or after small words like to, with and for (him, her, them: 'Give it to him', 'Play with them'), so 'Her did it' becomes 'She did it' and 'Him is my friend' becomes 'He is my friend'; and use his, her and their for what belongs to someone ('his hat', 'her bag', 'their kite') (personal pronouns, third person: subject he, she, they; object him, her, them; possessive his, her, their; Haas and Owens 1985; Fitzgerald 2020; DfE Development Matters 2021).",
  ["Says he or she about a person already named, instead of saying the name again",
   "Says they about two or more people, and it about a thing or an animal",
   "Chooses he, she or they before a doing word and him, her or them after it ('She did it', 'Give it to him')",
   "Says his, her or their for what belongs to someone ('her bag', 'their kite')"],
  "Look at a picture book with {{name}} and ask 'What is he doing? What are they doing?' When {{name}} says 'Her is running', say it back the right way without stopping the chat: 'Yes, she is running fast!' Play a passing game with a ball: 'Throw it to him. Now give it to her.'",
  [], [("y65_i_me_you", "h", "Saying I before a doing word and me after it, for the speaker, comes before choosing he or him, she or her and they or them for other people")])

# ---------------------------------------------------------------- foundation edge: the v1 topic that builds on it
U("y84_he_she_they", "mt_9yFAtUkoYr", "s", "Saying he, she and they for people you have already named comes before choosing pronouns in writing so the reader knows who is meant")
