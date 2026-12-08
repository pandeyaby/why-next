"""Wave 55 (6 Dec 2026): one new young English topic, because the last six lessons were English 8-10, Maths 13-14,
Personal & Social 6-7, Science 14-16, Maths 4-5 and Learning to Learn 9-11, so English and Science were due by rotation,
with ages 5-7 and 11-14 due. Every v1 English topic in the viewer for ages 2-8 is built or overlaps (checked on 6 Dec
2026 against learn/lessons/*.json by topicId and by title, key idea and text). English age 5-7 groups all have v1
cluster summaries, so the topic starts at 4 in Phonics & Word Reading (Letters and Sounds Phase 2 teaches ff, ll and ss
as graphemes in Reception), with the Year 1 spelling rule taking it to 6. Checked against lesson titles, key ideas,
kid text and labs on 6 Dec 2026:
- Double letters at the end: off, bell, kiss and buzz (English, Phonics & Word Reading 4-6): the 'floss' spelling rule.
  ff, ll, ss and zz are double-letter graphemes: two letters, one sound (phoneme), so bell has 4 letters but 3 sounds
  (b-e-ll) and gets a bar, not two dots, under ll as a sound button; at the end of a short word, straight after one
  vowel letter, the sounds /f/, /l/, /s/ and /z/ are usually spelt ff, ll, ss and zz (off, puff, cliff; bell, hill,
  doll; kiss, dress, glass; buzz, fizz, jazz); after two vowel letters the end sound takes one letter (leaf, roof,
  wheel, seal); a few short words break the rule and must be learned as tricky words (if, of, us, bus, yes, gas, pal;
  is, his, has and as end in /z/ spelt s); and the plural ending -s (cats, dogs) is not a floss ending. England's
  National Curriculum English Appendix 1, Year 1 spelling ('The /f/, /l/, /s/, /z/ and /k/ sounds are usually spelt
  as ff, ll, ss, zz and ck if they come straight after a single vowel letter in short words. Exceptions: if, pal, us,
  bus, yes'); DfES Letters and Sounds 2007, Phase 2 sets 5 and 6 (ff, ll, ss) and Phase 3 (zz); CCSS RF.K.3, RF.1.3.
  'Consonant Digraphs' (4-7, flagdgraph) is sh, ch, th, ng, ck, ph and wh, and ck/tch endings; 'Spelling Verb Endings'
  (5-6) adds -ing and -ed; 'Past, Present and Progressive Tense' and 'Reading Inflectional Endings' double a consonant
  before a suffix (hop, hopping), a different rule; 'Advanced Spelling Conventions' is -fer, ie/ei and ough. No lesson
  teaches ff, ll, ss and zz at the end of short words."""
from dsl import T, U, C, P

PWR = "Phonics & Word Reading"

# ---------------------------------------------------------------- English, ages 4-6 (ff, ll, ss, zz: the floss rule)
T("y55_floss", P, PWR, "Double letters at the end: off, bell, kiss and buzz", "4-6",
  "Read ff, ll, ss and zz as one sound each (double-letter graphemes: two letters, one phoneme), so bell has 4 letters but 3 sounds, b-e-ll, with one sound button (a bar) under ll; spell the end of a short word with ff, ll, ss or zz when the sound comes straight after one vowel letter (off, puff, cliff; bell, hill, doll; kiss, dress, glass; buzz, fizz), but with one letter after two vowel letters (leaf, roof, wheel, seal); and learn the few short words that break the rule as tricky words (if, us, bus, yes; is, his and has end in /z/ spelt s). England's National Curriculum Year 1 spelling: the /f/, /l/, /s/, /z/ and /k/ sounds are usually spelt ff, ll, ss, zz and ck straight after a single vowel letter in short words, with exceptions if, pal, us, bus, yes; Letters and Sounds Phase 2 teaches ff, ll and ss in Reception",
  ["Says that ff, ll, ss and zz each make one sound, and counts the sounds in bell, kiss and off",
   "Spells the end sound with a double letter after one vowel letter in a short word (hill, dress, fizz, cliff)",
   "Uses one letter after two vowel letters (leaf, wheel, roof)",
   "Knows bus, yes, us and if as rule breakers, and does not add a double letter to them"],
  "Write 'be' on a sticky note and ask {{name}} to finish 'bell'. One l or two? Count the vowel letters together: just one, e, so it is ll. Then try 'whee' for wheel: two vowel letters, so just one l.",
  [], [("mt_F978c32kDr", "s", "Knowing the sound each single letter makes comes before reading two of the same letter as one sound"),
       ("mt_9-OHslmt1g", "s", "A consonant digraph such as sh is two letters for one sound; ff, ll, ss and zz are the same idea with a letter doubled"),
       ("y50_middle_sound", "s", "Hearing the short vowel in the middle of a word is how a child knows the end sound comes straight after one vowel")])

# ---------------------------------------------------------------- foundation edge: the v1 topic that builds on it
U("y55_floss", "mt_AhfyJoTQtY", "s", "Spelling short words from dictation uses the rule that ff, ll, ss and zz follow one short vowel at the end")
