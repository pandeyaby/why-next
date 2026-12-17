"""Wave 91 (17 Dec 2026, ~midnight run): two new topics aged 2-11, Science 5-7 and English 8-10. The last six lessons
were 3-4, 6-7, 10-11, 11-12, 14-16 and 4-5; the 6 PM run named Maths, Science and English, and ages 5-7, 7-11 and 16-18,
as due next. Every unbuilt young v1 Maths topic was checked and overlaps an existing lesson (shapes turned round,
the equals sign, ten frames, scales, timetables, bar charts and the rest are all built), so this run builds Science and
English, and Maths stays first in line for the next run.
Checked against lesson titles, key ideas, kid text and labs on 17 Dec 2026:
- Echoes: sound bouncing back (Science 5-7): 'Making loud and quiet sounds' (3-4), 'Vibrations & Sound' (687, 6-9),
  'Pitch of Sounds' (492), 'Sound Travels Through Materials' (8-9, muffling), 'Sound fading with distance' (876, 8-9)
  and 'Hearing range, ultrasound and infrasound' (747, 14-16, names echolocation in passing). No lesson teaches what
  an echo is: a sound that bounces off a big hard surface (a cliff, a tall wall, the inside of a tunnel or an empty
  hall) and comes back to your ears a moment later; it is your own sound coming back, not someone copying you; you
  only hear a separate echo when the wall is far away (about 17 m or more, because sound travels about 340 m every
  second and the ear needs about a tenth of a second between the two sounds), and the further the wall, the longer the
  wait; hard, smooth surfaces bounce sound well, while soft things (curtains, cushions, carpet, snow, a crowd of
  coats) soak it up, so a bedroom or a snowy field gives no echo; and bats and dolphins use echoes to find their way.
  SPACE project, Watt and Russell (1990) Sound, Liverpool University Press; Eshach and Schwartz (2006) International
  Journal of Science Education 28(7): 733-764; NGSS 1-PS4 (sound); speed of sound about 343 m/s in air at 20 C.
- Limericks: five lines, AABBA and a bouncy beat (English 8-10): 'Forms of Poetry and Performance' (7-10, flagpoem)
  teaches haiku, narrative poems and free verse; 'Poetic forms and conventions' (aClzPBiS9k, 14-16) labels rhyme schemes
  for sonnets and scans pentameter; 'Hearing rhyme in songs' (2-3) and 'Same first sound' (3-4) hear rhyme and
  alliteration. No lesson teaches the limerick: five lines; lines 1, 2 and 5 rhyme with each other (A) and are longer,
  with three strong beats; lines 3 and 4 are shorter, with two strong beats, and rhyme with each other (B), so the
  rhyme scheme is AABBA; the beat bounces da-da-DUM (There WAS an old MAN with a BEARD); rhymes are judged by sound,
  not spelling (beard and feared rhyme; cough and though do not); line 1 often names a person and a place, and the last
  line gives a funny twist or, in Edward Lear's limericks, comes back to line 1. Lear (1846) A Book of Nonsense;
  DfE (2013) English programmes of study, Years 3-4, 'recognising some different forms of poetry'."""
from dsl import T, C

WLS = "Waves, Light & Sound"
ET = "English Thinking"

# ---------------------------------------------------------------- Science, ages 5-7 (echoes)
T("y91_echo", C, WLS, "Echoes: sound bouncing back", "5-7",
  "Explain what an echo is: a sound that travels out, bounces off a big hard surface (a cliff, a tall wall, the inside of a tunnel, an empty hall or a swimming pool) and comes back to your ears a moment later, so the echo is your own sound coming back, not someone copying you; you only hear a separate echo when the hard surface is far away (about 17 m or more: sound travels about 340 m every second and the ear needs about a tenth of a second between the two sounds), and the further away the wall is, the longer you wait for the echo; hard, smooth surfaces such as stone, brick, tiles and glass bounce sound well, while soft things such as curtains, cushions, carpet, coats and snow soak sound up, so a bedroom or a snowy field gives no echo and a soft wall stops one; and some animals, such as bats and dolphins, make sounds and listen for the echoes to find food and their way in the dark (echo, reflect, bounce back, absorb, hard and soft surfaces; SPACE project, Watt and Russell 1990; Eshach and Schwartz 2006; NGSS 1-PS4).",
  ["Says that an echo is your own sound bouncing back off a big hard surface",
   "Says that a far-away wall gives a longer wait before the echo, and a wall that is too close gives no separate echo",
   "Picks hard, smooth surfaces as the ones that bounce sound back, and soft things as the ones that soak it up",
   "Says that bats and dolphins listen for echoes to find their way and their food"],
  "Next time you walk through a tunnel or under a bridge, or stand in an empty hall or by a big wall, clap once with {{name}} and listen. Ask: 'Did you hear it come back? Where did it bounce?' Then try the same clap in a bedroom with curtains and ask why the echo has gone.",
  [], [("ey_loud_quiet", "h", "Making sounds loud and quiet, and knowing that sounds come from a source, comes before following a sound out to a wall and back"),
       ("y8_env_sounds", "s", "Telling everyday sounds apart by listening comes before listening for the moment a sound comes back as an echo"),
       ("mt_nwSWPTENmv", "s", "Knowing that we hear sounds with our ears comes before knowing that an echo is a sound coming back to our ears")])

# ---------------------------------------------------------------- English, ages 8-10 (limericks)
T("y91_limerick", C, ET, "Limericks: five lines, AABBA and a bouncy beat", "8-10",
  "Recognise and write a limerick, a short funny poem with a fixed form: it has five lines; lines 1, 2 and 5 are the long lines, each with three strong beats, and they rhyme with each other (A); lines 3 and 4 are the short lines, each with two strong beats, and they rhyme with each other (B), so the rhyme scheme is AABBA; the beat bounces in a da-da-DUM pattern (There WAS an old MAN with a BEARD); rhymes are judged by the sound at the end of the line, not the spelling (beard and feared rhyme, cough and though do not); the first line often names a person and a place; and the last line gives a funny twist, or, in Edward Lear's limericks, comes back to the first line (limerick, rhyme scheme, stressed syllable, beat, line; Lear 1846 A Book of Nonsense; DfE 2013 English Years 3-4: recognising some different forms of poetry).",
  ["Counts five lines and labels the rhyme scheme of a limerick as AABBA",
   "Says which lines are long, with three strong beats, and which are short, with two",
   "Judges a rhyme by its sound, not its spelling",
   "Finishes or writes a limerick that keeps the AABBA pattern and the da-da-DUM beat"],
  "Read Edward Lear's 'There was an Old Man with a beard' aloud with {{name}} and tap the table on each strong beat. Then make one up together about someone you know: 'There was a young boy from ...'. Ask which lines must rhyme and whether the short lines still bounce.",
  [], [("mt_gR5_n99Ntt", "s", "Knowing that poems come in forms with their own features (haiku, narrative, free verse) comes before learning the fixed form of a limerick"),
       ("y11_rhyme", "s", "Hearing that words rhyme comes before labelling which lines of a poem rhyme with letters")])
