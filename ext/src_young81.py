"""Wave 81 (13-14 Dec 2026, ~11:49 PM run): one new young English topic and one new young Science topic. The last
three lessons were Learning to Learn 9-10, Maths 12-14 and Personal & Social 2-3, and English and Science were next
by rotation with ages 5-7 due, so both of this run's lessons are aged 2-11. Every young v1 English and Science topic
left in the ranker list overlaps a built lesson (see the wave 79 notes and the skipped list), so both are ext topics
in domains whose ext summaries exist (Phonics & Word Reading 4, Ecosystems & Habitats 5). Checked against lesson
titles, key ideas, kid text and labs on 13 Dec 2026:
- Real or alien? Reading made-up words (English 4-6): 'Blending Sounds to Read Words' (414, flagblend) teaches
  pushing sounds together in real words; 'Consonant Digraphs' (420) and 'Vowel Digraphs' (433) teach the spellings;
  'Reading High-Frequency Words by Sight' (358) and 'Tricky words' (782) are words learnt by heart; 'Decoding
  unfamiliar words' (771, ages 7-9) is roots, silent letters and word origins; 'Reading fluently' (417) is pace and
  phrasing. No lesson teaches reading pseudo-words (alien words): that a made-up word can be read just like a real
  one, sound by sound, that two letters can make one sound in it too (sh, ch, th, ck, ee), and that a reader must not
  change it into a real word that looks like it (reading frop as frog). DfE (2013) National Curriculum, English
  Appendix 1 and Year 1 word reading: 'apply phonic knowledge and skills as the route to decode words'; 'read
  accurately by blending sounds in unfamiliar words containing GPCs that have been taught'. Standards and Testing
  Agency, Phonics screening check (Year 1, each June since 2012): 40 words, half of them pseudo-words shown next to a
  picture of an alien so children know they are not real words; checkers accept any plausible reading of a
  pseudo-word's graphemes. Reading a pseudo-word as a similar real word (a lexicalisation error) is the slip the
  check is built to catch (Duff, Mengoni, Bailey and Snowling 2015, Journal of Research in Reading 38(2): 109-123,
  on the check's validity).
- Eyes at the front or the side? Hunters and the hunted (Science 5-7): 'Predator hunting strategies' (7-9) is pack
  hunting, ambush and webs; 'Animal Camouflage' (5-7) is colour and pattern; 'Nocturnal Animals' (5-7) is big eyes
  for the dark; 'How the eye works' (7-9) is the eye's parts; 'Bird beaks' (5-6) is beak shape. No lesson teaches
  where the eyes sit on the head: eyes on the sides (rabbit, horse, deer, mouse) see nearly all the way round, so
  a prey animal spots a hunter creeping up; eyes at the front (cat, fox, lion, wolf) both look at the same thing, so
  a hunter can judge how far away its prey is before it pounces; you cannot have both, and side eyes still leave
  blind spots (a rabbit cannot see a carrot right under its nose). Heesy (2004), The Anatomical Record 281A:
  1104-1110: across mammals, the more the orbits face forward, the wider the binocular field. Heesy (2008), Brain,
  Behavior and Evolution 71(1): 54-67, 321 mammal taxa: animal-eating (faunivorous) mammals have more forward-facing
  orbits than non-predatory ones. Rabbit visual field nearly 360 degrees, binocular overlap about 10 to 35 degrees,
  blind spot about 10 degrees in front of the nose and under the chin (Peiffer, Pohm-Thorsen and Corcoran 1994, The
  Biology of the Laboratory Rabbit; House Rabbit Society). Humans see about 180 to 200 degrees across, of which
  about 120 to 140 is seen by both eyes (Heesy 2004 table: 140). Monkeys and people have forward eyes too (Cartmill
  1974, Science 184: 436-443, links them to catching insects by sight), so the rule of thumb is 'mostly', not
  'always'. NC 2013 Year 1: describe and compare the structure of a variety of common
  animals; NGSS 1-LS1-1 and 4-LS1-1: animals have external structures that help them survive."""
from dsl import T, U, C, P

PW = "Phonics & Word Reading"
EH = "Ecosystems & Habitats"

# ---------------------------------------------------------------- English, ages 4-6 (pseudo-words)
T("y81_alien", P, PW, "Real or alien? Reading made-up words", "4-6",
  "Read made-up words (pseudo-words, which a phonics book or the Year 1 phonics screening check shows next to an alien) the same way as real words: say the sound for each letter or letter group from left to right and blend them, so vop is v-o-p and blim is b-l-i-m; spot two letters that make one sound in a made-up word too (shum is sh-u-m, 3 sounds, and cheet is ch-ee-t); never change a made-up word into a real word that looks like it (frop is not frog, and bist is not best), because every letter counts; and tell a real word from an alien word by asking whether it means something, not by how it looks",
  ["Reads a made-up word such as vop or zid by saying each sound and blending, without guessing",
   "Reads a digraph as one sound in a made-up word, such as sh in shum and ee in cheet",
   "Reads frop as frop, not frog: does not change a made-up word into a real word that looks like it",
   "Sorts real words from alien words by asking whether the word means something"],
  "Write a few made-up words on paper, like vop, shum and blim, and draw a little alien next to each. Ask {{name}} to read the alien's name sound by sound. If they say a real word instead (frog for frop), point to the letter that changed and read it together.",
  [], [("mt__KHQttMde3", "h", "Blending sounds into a real word comes before blending the sounds of a made-up word, where there is no meaning to help"),
       ("mt_9-OHslmt1g", "s", "Knowing that sh, ch, th and ck make one sound comes before spotting them inside a made-up word")])

# ---------------------------------------------------------------- Science, ages 5-7 (eye position, predator and prey)
T("y81_eyes", C, EH, "Eyes at the front or the side? Hunters and the hunted", "5-7",
  "Explain where an animal's eyes sit and why: animals that are hunted, such as rabbits, horses, deer and mice, mostly have eyes on the sides of the head, so together the eyes see nearly all the way round and the animal can spot a predator creeping up from the side or behind; hunters such as cats, foxes, lions and wolves mostly have eyes at the front, so both eyes look at the same thing and the animal can judge how far away its prey is before it pounces; an animal cannot have both (more of an all-round view means less area seen by both eyes); even side eyes leave blind spots, such as right in front of a rabbit's nose; and the rule is 'mostly', not 'always': monkeys and people have front eyes too, and they help us judge how far away something is when we reach, grab or catch",
  ["Says that eyes on the sides see nearly all the way round, which helps a hunted animal spot danger",
   "Says that eyes at the front both see the same thing, which helps a hunter judge how far to jump",
   "Sorts common animals by eye position and links side eyes to the hunted and front eyes to hunters",
   "Says that an animal cannot have both and that side-eyed animals still have blind spots"],
  "Look at pictures or a pet with {{name}}: are the eyes on the sides of the head or at the front? Then cover one eye each and try to touch your fingertips together at arm's length. It is harder with one eye, which is why hunters have two eyes looking the same way.",
  [], [("mt_13CtLTcWUB", "h", "Knowing that some animals eat other animals comes before seeing how the hunters' and the hunted's eyes suit their lives"),
       ("mt_fDoE-pL6Jv", "s", "Naming and comparing animals' body parts comes before comparing where their eyes sit and why")])

# ---------------------------------------------------------------- foundation edge: the v1 topic that builds on it
# (y81_eyes starts at 5, the youngest v1 age, so it cannot take a foundation edge; it sits beside 'Predator hunting
#  strategies' instead)
U("y81_alien", "mt_14OR-MhGJ9", "s", "Reading made-up words sound by sound, without turning them into real words, comes before decoding long unfamiliar words by their parts")
