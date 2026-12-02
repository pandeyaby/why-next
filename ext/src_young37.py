"""Wave 37 (1 Dec 2026): one new young English topic and one new young Personal & Social topic, because the last six
lessons were Personal & Social 6-7, Maths 15-17, English 3-4, Science 9-11, Learning to Learn 6-7 and Maths 4-5, so young
English and young Personal & Social were due, and the ranker holds no English or Personal & Social topic for ages 2-11
without a lesson. Both fill gaps, checked against lesson titles, key ideas, kid text and labs on 1 Dec 2026:
- Words with two meanings: bat, bark and duck (English, Vocabulary 4-5): multiple-meaning words (homonyms: same
  spelling, same sound, different meanings) and sentence-level context clues. 'Homophones' (7-9) is words that sound the
  same but are spelt differently (see, sea); 'Shades of Meaning' (5-9) is near-synonyms such as big, huge, enormous;
  'Literal vs Figurative Language' (8-9) is idioms; 'Feeling of not understanding' (Learning to Learn 6-7) uses bat and
  bark only as an example of noticing confusion. No lesson teaches that one word can name two different things, using
  the other words in the sentence to choose the meaning, or checking whether the picture in your head makes sense.
  Common Core L.K.4a: 'Identify new meanings for familiar words and apply them accurately (e.g., knowing duck is a bird
  and learning the verb to duck)'; L.1.4a: 'Use sentence-level context as a clue to the meaning of a word or phrase'.
  Mazzocco (1997), Journal of Child Language 24(2): children often keep the meaning they know best even when the
  sentence points to the other one; Doherty (2000), Journal of Child Language 27(2): knowing that one word can have two
  meanings grows in the early years.
- Looking after a pet: what it needs every day (Personal & Social, Responsible Decision-Making 6-7): the five welfare
  needs a pet owner must meet (Animal Welfare Act 2006, s.9; PDSA and RSPCA): the right food and fresh water, a
  suitable home, company or living alone as the animal needs, time to behave normally (run, dig, play), and health care
  from a vet, with a grown-up in charge and the child helping. 'Being gentle with people, animals and plants' (3-4) is
  gentle hands; 'Staying safe around dogs' (4-5) is the child's own safety; 'Wild, Farm & Pet Animals' (Science 5-7)
  sorts animals into three groups; 'Habitats and basic needs' (Science) is wild habitats. No lesson teaches what a pet
  needs every day: hay, not carrots, as most of a rabbit's food (RSPCA: hay and grass about 85%, carrots only as small
  treats), a big tank with a filter, not a bowl, for a goldfish (RSPCA), a rabbit friend for a rabbit but a home alone
  for a Syrian hamster (RSPCA), and spotting a poorly pet."""
from dsl import T, U, C, P

VOC, RDM = "Vocabulary", "Responsible Decision-Making"

# ---------------------------------------------------------------- English, ages 4-5 (multiple-meaning words)
T("y37_two_meanings", C, VOC, "Words with two meanings: bat, bark and duck", "4-5",
  "Know that some words look and sound the same but name two different things (multiple-meaning words, also called homonyms): a bat is an animal that flies at night and also the stick you hit a ball with; a dog's bark is the noise it makes and a tree's bark is its rough outside; a duck is a bird and to duck is to bend down fast; use the other words in the sentence as clues (context clues) to choose the meaning: 'The bat flew out of the cave' needs the animal, 'Hit the ball with the bat' needs the stick; check that the picture in your head makes sense, and if it is silly, try the other meaning; and know these are not homophones, which sound the same but are spelt differently (see and sea)",
  ["Names two meanings for a familiar word such as bat, bark or duck",
   "Points to the clue words in a sentence that show which meaning is meant",
   "Notices when a meaning makes a sentence silly and switches to the other meaning",
   "Makes up two sentences that use the same word with its two meanings"],
  "Play 'two pictures' with {{name}}: say a word such as bat, ring or watch and take turns to draw or act both meanings. Then say a sentence and ask which picture fits, and which words told them.",
  [], [("y11_everyday_words", "s", "Knowing everyday names for things comes before learning that one name can belong to two things")])

# ---------------------------------------------------------------- Personal & Social, ages 6-7 (caring for a pet)
T("y37_pet_care", P, RDM, "Looking after a pet: what it needs every day", "6-7",
  "Help a grown-up look after a pet by knowing the five things every pet needs: the right food and fresh, clean water every day (most of a rabbit's food is hay, and carrots are only a small treat; chocolate and grapes can make a dog very ill); a good home with room to move, a place to hide and the right size (a goldfish needs a big tank with a filter, not a small bowl); company that suits it (a rabbit needs another friendly rabbit, but a Syrian hamster likes to live on its own); time to do what it likes doing (a dog needs a walk every day, a rabbit needs to hop and dig); and help when it is poorly (not eating, hiding or limping means tell a grown-up, who may take it to the vet), knowing that a grown-up is in charge and the child helps",
  ["Names the five things a pet needs: food and water, a home, company, play and health care",
   "Chooses hay, not carrots, as most of a rabbit's food, and keeps people sweets away from pets",
   "Says which pets like a friend of their own kind and which like to live alone",
   "Spots signs that a pet may be poorly and tells a grown-up"],
  "If you have a pet, or visit one, let {{name}} help with one daily job, such as fresh water. Ask: 'What else does it need today?' Use the five needs: food and water, a home, a friend, play and the vet.",
  [], [("ey_gentle_hands", "s", "Being gentle with animals comes before helping to care for one every day"),
       ("y15_dogs", "s", "Staying safe around dogs comes before helping to look after a pet"),
       ("mt_muxjw0fxxN", "s", "Knowing that pets are kept by people who care for them every day comes before learning what a pet needs")])

# ---------------------------------------------------------------- foundation edge: a v1 topic that builds on it
U("y37_two_meanings", "mt_37QCuGOxFe", "s", "Knowing one word can have two meanings comes before telling apart words that only sound the same, such as see and sea")
