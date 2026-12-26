"""Wave 94 (17 Dec 2026, ~6 PM run): two new topics aged 2-4, Maths 3-4 and English 3-4. The ~noon run named English,
Maths and Personal & Social, and ages 11-14, 14-16 and 16-18, as due next, but the standing rule favours ages 2-11
(at least 2 of every 3 lessons), and ages 2-4 still has the fewest flagship lessons of any band. Every unbuilt young v1
Maths and English topic overlaps an existing lesson, so both are new.
Checked against lesson titles, key ideas, kid text and labs on 17 Dec 2026:
- Which holds more? Pouring to compare (Maths 3-4): 'Heavy and light, full and empty' (3-4: one cup full, empty or
  half full), 'Capacity and volume' (5-6: measure by counting equal cups), 'Big and small, long and short' (compare
  sizes by lining up ends) and 'Comparing and ordering measurements' (6-7: compare measured numbers). No lesson
  teaches comparing how much two containers hold by pouring: pour everything from one into the other; if it fills the
  other and some is left over, the first holds more; if it does not fill the other, the first holds less; if it fills
  it just to the top, they hold the same; a tall, thin container can hold less than a short, wide one, so looking at
  the height can fool you; and the fair way to compare is to pour. Piaget and Inhelder conservation of quantity
  (children judge by height); DfE (2021) Development Matters, Mathematics, 3 and 4 year olds: 'Make comparisons
  between objects relating to size, length, weight and capacity'; Reception: compare capacity; DfE (2013) National
  Curriculum Mathematics Year 1: compare, describe and solve practical problems for capacity and volume.
- What is happening now? is jumping, are sleeping (English 3-4): 'Putting two words together' (2-3: dog run),
  'Talking about what happened: went, not goed' (4-5: past tense with -ed and irregular forms), 'Basic Nouns & Verbs'
  (5-6), 'Past, Present and Progressive Tense' (6-7) and 'He, she and they'. No young lesson teaches saying what is
  happening right now: a doing word with -ing, and a helper word, is for one and are for more than one (I am, you
  are); 'The dog is jumping' tells what is happening now, 'The dog jumped' tells what already happened; young children
  often leave out the helper ('dog jumping'), so say the helper too; and one doing word can go with he, she, it or
  they by changing only the helper. Brown (1973) A First Language (the -ing ending is among the first grammatical
  morphemes, and is/are follow); DfE (2021) Development Matters, Communication and Language, 3 and 4 year olds: 'Use
  longer sentences of four to six words'; DfE (2013) NC English Appendix 2 Year 1 (the progressive form).
"""
from dsl import T, U, M, C, L

ME, SL = "Measurement", "Speaking & Listening"

# ---------------------------------------------------------------- Mathematics, ages 3-4 (comparing capacity by pouring)
T("y94_holds_more", C, ME, "Which holds more? Pouring to compare", "3-4",
  "Find out which of two containers holds more by pouring, not by looking: pour everything from one into the other; if it fills the other and some is left over, the first holds more; if it does not fill the other, the first holds less; if it fills the other just to the top, they hold the same; a tall, thin cup can hold less than a short, wide bowl, so the taller one does not always hold more; use the words holds more, holds less, holds the same and capacity (capacity, holds more, holds less, the same, pour, tall, wide; DfE Development Matters 2021, 3 and 4 year olds 'make comparisons between objects relating to size, length, weight and capacity'; DfE National Curriculum 2013 Year 1 capacity).",
  ["Pours the water from one container into another to see which holds more",
   "Says which container holds more, holds less or holds the same after pouring",
   "Says that the taller container does not always hold more",
   "Picks the container that holds the most from three by pouring"],
  "In the bath or at the water tray, fill a tall thin cup and pour it into a short wide bowl. Ask {{name}}, 'Which holds more?' Did they pour to check, or just pick the taller one?",
  [], [("ey_heavy_light", "h", "Knowing full, half full and empty comes before comparing how much two containers hold")])
U("y94_holds_more", "mt_4lp_b5Pzik", "h", "Comparing how much two containers hold by pouring comes before measuring capacity by counting equal cups")

# ---------------------------------------------------------------- English, ages 3-4 (present progressive in talk)
T("y94_happening_now", L, SL, "What is happening now? is jumping, are sleeping", "3-4",
  "Say what is happening right now with a helper word and a doing word ending in -ing: the dog is jumping, the birds are flying; use is for one (he is, she is, it is) and are for more than one (they are), am for I and are for you; keep the helper word in, because 'dog jumping' leaves it out; the -ing doing word says the action is going on now, while jumped says it already happened; answer 'What is the dog doing?' with a whole sentence (present progressive, helper verb is/are/am, -ing, doing word; Brown 1973; DfE Development Matters 2021, 3 and 4 year olds 'use longer sentences of four to six words').",
  ["Says what someone is doing now with is or are and an -ing doing word",
   "Chooses is for one and are for more than one",
   "Puts the helper word back when it is left out: dog jumping becomes the dog is jumping",
   "Tells 'is jumping' (now) apart from 'jumped' (already happened)"],
  "Look at a picture book with {{name}} and ask, 'What is the dog doing?' Help them say a whole sentence: 'The dog is running.' Then point to two animals and see if they use are.",
  [], [("y29_two_words", "h", "Joining two words, like dog run, comes before saying a whole sentence about what is happening now"),
       ("y11_everyday_words", "s", "Knowing names for things helps say who is doing something")])
U("y94_happening_now", "mt_enj1sMcfOT", "s", "Saying what is happening now with is and -ing comes before talking about what already happened with -ed and went")
