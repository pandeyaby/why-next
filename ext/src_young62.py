"""Wave 62 (8 Dec 2026): one new English topic aged 7-8, because the last six lessons were Maths 3-4, Learning to Learn
4-5, Science 8-9, English 11-14, Personal & Social 14-15 and Learning to Learn 9-10, then Science 9-11 earlier in this
run, so a young English lesson was due by rotation. Every unbuilt v1 English topic for ages 2-11 is built or skipped.
v1 already has English cluster summaries for every spelling and phonics domain at ages 5-7, so the topic sits in
Handwriting & Transcription at age 7 (the National Curriculum puts spelling under 'transcription'). Checked against
lesson titles, key ideas, kid text and labs on 8 Dec 2026:
- Spelling -le, -el, -al and -il at the end of words (English 7-8): the same end sound (a weak vowel and /l/, as in
  table, camel, metal and pencil) has four spellings; -le is the most common; -el is used after m, n, r, v and w and
  more often than not after s (camel, tunnel, squirrel, travel, towel, tinsel); not many nouns end in -al but many
  describing words do (metal, pedal, capital, hospital, animal; magical, musical); few words end in -il (pencil,
  fossil, nostril). DfE (2013) National Curriculum in England: English programmes of study, Appendix 1 Spelling, Year 2:
  'The /l/ or /el/ sound spelt -le at the end of words', '-el', '-al' and 'Words ending -il', with the rules and example
  words above. 'Reading Longer Words in Syllables' (lesson 842) reads a consonant-le syllable (ta-ble) but never
  chooses between -le, -el, -al and -il; 'Double letters at the end' is ff, ll, ss and zz; 'Alternative Spellings for
  Known Sounds' and 'Alternative Spellings for Sounds' are vowel and consonant graphemes, not word endings; 'Advanced
  Spelling Conventions' is -fer, ie/ei and ough. No lesson teaches choosing the spelling of this end sound."""
from dsl import T, P

HT = "Handwriting & Transcription"

# ---------------------------------------------------------------- English, ages 7-8 (spelling the end sound -le, -el, -al, -il)
T("y62_le_el_al_il", P, HT, "Spelling -le, -el, -al and -il at the end of words", "7-8",
  "Choose the spelling of the end sound in words such as table, camel, metal and pencil, which sound alike at the end but are spelt -le, -el, -al or -il: -le is the most common spelling (table, apple, bottle, little, middle); -el is used after m, n, r, v and w and more often than not after s (camel, tunnel, squirrel, travel, towel, tinsel), because -le after these letters would look wrong; not many nouns end in -al, but many describing words do (metal, pedal, capital, hospital, animal; magical, musical, natural); and only a few words end in -il (pencil, fossil, nostril), so learn them as a small set (DfE 2013, National Curriculum English Appendix 1, Year 2 spelling).",
  ["Says that table, camel, metal and pencil end with the same sound but are spelt four different ways",
   "Says that -le is the most common spelling of this end sound",
   "Chooses -el after m, n, r, v and w, as in camel, tunnel, squirrel, travel and towel",
   "Spells a small set of -al and -il words correctly, such as metal, animal, pencil and fossil"],
  "Write table, camel, metal and pencil on four cards. Say them together and notice the ending sounds the same. Then ask {{name}} to sort new words, such as bottle, tunnel, pedal and fossil, under the card with the same ending.",
  [], [("mt_kVzAFMuFc4", "h", "Splitting a word into syllables, including a final consonant-le syllable such as ta-ble, comes before choosing how to spell that last syllable"),
       ("y55_floss", "s", "Spelling rules for word endings start with double letters at the end, such as bell and kiss"),
       ("mt_OgJPbGkrYk", "s", "Knowing that one sound can have more than one spelling comes before choosing between -le, -el, -al and -il")])
