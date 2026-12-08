"""Wave 48 (4 Dec 2026): one new young English topic, because the last six lessons were English 4-5, Personal & Social
6-7, Maths 15-17, Learning to Learn 9-10 and Science 8-11 (Simple Design Problems, built earlier in this run), so young
English was due by rotation, and the ranker holds no English topic for ages 2-13 without a lesson. It fills a gap,
checked against lesson titles, key ideas, kid text and labs on 4 Dec 2026:
- Sound words: buzz, splash and pop (English, Vocabulary 4-5): some words copy the sound they name (onomatopoeia):
  a bee goes buzz, a balloon goes pop, water goes splash; a sound word is not the same as a naming word (bee names the
  insect, buzz copies its sound); a big, loud sound gets a big, loud word (BOOM, SPLASH) and a small one a small word
  (tap, drip), and picture books often print loud sound words in big letters; people in different languages copy the
  same sound with different words (a dog's bark is woof in English, guau in Spanish, wan wan in Japanese and wau wau in
  German), so none of them is the one right word; and sound words make a story come alive when read aloud, as in
  'We're Going on a Bear Hunt' (Rosen and Oxenbury 1989: swishy swashy, splash splosh, squelch squerch). Imai et al.
  (2008, Cognition 109) and Laing (2019, Language and Cognition 11) on sound-symbolic words in early word learning;
  Assaneo, Nichols and Trevisan (2011, PLoS ONE 6) on how onomatopoeia copy sounds yet differ between languages;
  Development Matters (2021) Reception 'listen carefully to rhymes and songs, paying attention to how they sound' and
  'learn rhymes, poems and songs'. 'Telling sounds apart' (2-3) is listening to real sounds and naming what made them,
  with no words that copy sounds; 'Voice sounds' (3-4) is making long, short, loud and high sounds with the voice;
  'Hearing rhyme in songs' and 'Same first sound (alliteration)' are about sounds inside words; 'Writing Poetry' (6-7)
  is rhyme, couplets and beats; onomatopoeia appears only as a term in teen poetry lessons. No lesson teaches words
  that copy sounds."""
from dsl import T, U, L

VOC = "Vocabulary"

# ---------------------------------------------------------------- English, ages 4-5 (sound words, onomatopoeia)
T("y48_sound_words", L, VOC, "Sound words: buzz, splash and pop", "4-5",
  "Know that some words copy the sound they name (onomatopoeia): a bee goes buzz, a balloon goes pop, water goes splash and a clock goes tick-tock; tell a sound word from a naming word (bee names the insect, buzz copies the sound it makes); choose a big, loud word for a big, loud sound (BOOM, SPLASH) and a small word for a small sound (tap, drip), as picture books often print loud sound words in big letters; know that people who speak other languages copy the same sound with different words (a dog's bark is woof in English, guau in Spanish, wan wan in Japanese and wau wau in German), so no one word is the right one; and join in with sound words when a story is read aloud, as in 'We're Going on a Bear Hunt' (swishy swashy, splash splosh, squelch squerch)",
  ["Matches sound words such as buzz, pop and tick-tock to the things that make the sounds",
   "Says whether a word names a thing (bee, drum) or copies a sound (buzz, boom)",
   "Picks a big word for a loud sound and a small word for a quiet one",
   "Says that other languages copy the same sound with different words"],
  "When you read a picture book together, stop at a sound word and ask {{name}}: 'What makes that sound? Can you say it loud or quiet, the way the thing would?'",
  [], [("y8_env_sounds", "s", "Telling everyday sounds apart comes before learning the words that copy them"),
       ("y11_everyday_words", "s", "Knowing the names of things comes before telling a naming word from a sound word"),
       ("y8_refrains", "s", "Joining in with repeated lines in stories is how children first join in with sound words")])

# ---------------------------------------------------------------- foundation edge: a v1 topic that builds on the new topic
U("y48_sound_words", "mt_YNe6siFTFq", "s", "Choosing words that sound like what they describe is one of the ways a poem makes words sound good together")
