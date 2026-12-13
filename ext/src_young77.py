"""Wave 77 (12 Dec 2026, ~5:49 PM run): one new young English topic. The last three lessons were Personal & Social 6-7,
Maths 13-14 and Science 9-10, and English was next by rotation, so this run's first lesson had to be English aged 2-11.
Every young v1 and ext English topic without a lesson is built or skipped (re-checked this run: Group discussions,
Phonics Vocabulary, Grammar words, Discussing Texts as a Group, Self-Correcting While Reading, Using New Vocabulary and
Writing opinions are all skipped as overlaps). v1 holds the Phonics & Word Reading cluster at age 5, so, like the floss
rule (wave 55), the topic sits in Phonics & Word Reading at ages 4-6. Checked against lesson titles, key ideas, kid
text and labs on 12 Dec 2026:
- c or k? Spelling the /k/ sound at the start of a word (English 4-6): 'Consonant Digraphs' (420) teaches ck after a
  short vowel at the end of a word (duck) and k after a consonant (milk), and names 'k rather than c before e, i and y'
  in one adult sentence only; its kid text, items and lab never choose between c and k. 'Double letters at the end'
  (1207) is ff, ll, ss and zz; 'Single Letter Sounds' gives c and k the same sound; 'Alternative Spellings for Known
  Sounds' (438) reads soft c (city) but never spells /k/. No lesson teaches the choice: the /k/ sound has three common
  spellings, c, k and ck; c is the usual spelling before a, o, u and before a consonant (cat, cot, cup, clap, crab);
  k is used before e, i and y (kit, kettle, sky, skip), because c before e, i or y says /s/ (city, cent); ck comes
  straight after one short vowel at the end of a short word (duck, sock) and k after a consonant or two vowel letters
  (milk, park, book). DfE (2013) National Curriculum in England: English programmes of study, Appendix 1 Spelling,
  Year 1: 'The /k/ sound spelt as k rather than as c before e, i and y' (Kent, sketch, kit, skin, frisky) and 'the
  /f/, /l/, /s/, /z/ and /k/ sounds spelt ff, ll, ss, zz and ck'; Year 2: 'The /s/ sound spelt c before e, i and y'.
  Rule breakers borrowed from other languages (kangaroo, koala, kayak) are named, not drilled."""
from dsl import T, U, P

PWR = "Phonics & Word Reading"

# ---------------------------------------------------------------- English, ages 4-6 (choosing c, k or ck for /k/)
T("y77_c_or_k", P, PWR, "c or k? Spelling the k sound: cat, kit and duck", "4-6",
  "Choose the grapheme for the /k/ sound, which can be spelt c, k or ck: at the start of a word use c before a, o, u or a consonant (cat, cot, cup, clap, crab), the most common spelling; use k before e, i and y (kit, kettle, king, sky, skip), because c before e, i or y says /s/ as in city and cent, so 'cit' would say sit; at the end of a short word use ck straight after one short vowel (duck, sock, back) and k after a consonant or two vowel letters (milk, park, book, week); a few words borrowed from other languages break the rule (kangaroo, koala, kayak) and are learned as they are (DfE 2013 National Curriculum, English Appendix 1, Year 1: 'The /k/ sound spelt as k rather than as c before e, i and y'; ck after a single vowel letter in short words).",
  ["Says that c, k and ck can all spell the /k/ sound",
   "Chooses c before a, o, u or a consonant and k before e, i or y at the start of a word (cat, cup, clap; kit, kettle, sky)",
   "Explains that c before e or i would say /s/, as in city, so kit cannot be spelt cit",
   "Spells ck straight after one short vowel at the end of a short word and k after a consonant or two vowels (duck, milk, book)"],
  "Write _at, _ing, _up and _ettle on paper and give {{name}} a c card and a k card. For each one, look at the letter after the gap together: a, o or u takes c; e or i takes k. Then read 'cit' aloud with the soft c sound and laugh at why kit needs a k.",
  [], [("mt_F978c32kDr", "s", "Knowing that the letters c and k both make the /k/ sound comes before choosing which one to write"),
       ("mt_9-OHslmt1g", "s", "Knowing ck as a consonant digraph, two letters for one sound, comes before choosing c, k or ck by position"),
       ("y55_floss", "s", "The floss rule (ff, ll, ss and zz after one short vowel) is the same idea as ck at the end of a short word")])

# ---------------------------------------------------------------- foundation edge: the v1 topic that builds on it
U("y77_c_or_k", "mt_AhfyJoTQtY", "s", "Spelling short words from dictation uses the rule for choosing c, k or ck for the /k/ sound")
