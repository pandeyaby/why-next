"""Wave 86 (15 Dec 2026, ~noon run): one new young topic, Science 3-4. The last five lessons were 8-9, 3-4 (English),
12-14 (Science), 4-6 (Maths) and 6-7 (Personal & Social); the 6 AM run named ages 2-4 as due next, and every young v1
Science topic without a lesson overlaps one that has a lesson. Ext Science groups with an ext summary at age 3 include
Forces & Motion 3 (pushes and pulls). Checked against lesson titles, key ideas, kid text and labs on 15 Dec 2026:
- Let go and it falls down (Science, Forces & Motion 3-4): 'Pushes and pulls in play' (3-4) is about pushes and pulls
  that the child makes; 'Rolling things down slopes' (4-5) says the Earth pulls a car down a ramp but teaches ramps,
  rolling and steepness; 'Air is all around us' (4-5) has a fan push a feather sideways; 'Forces Vocabulary' (5-8)
  names gravity as a non-contact force in one card; 'Floating and sinking' (3-4) is about water. The v1 topics 'Gravity
  & Falling Objects' and 'Gravity Pulls Things Down' are ages 9-11 and teach gravity as a force between masses and
  'down' as towards the Earth's centre. No lesson for ages 2-6 teaches falling itself: a thing you let go of falls
  down to the ground, never up or sideways; a thing stays up only while something holds it up (a table, a hook, a
  string, a hand), and when that support is taken away it falls; a ball dropped into a bendy tube comes out where the
  tube ends, not straight below (Hood 1995 found 2 to 4-year-olds search straight below: the 'gravity bias'); a big
  ball and a small ball let go together land together; a flat sheet of paper or a feather falls slowly because the
  air pushes on it, and the same paper scrunched into a ball falls fast. DfE Development Matters 2021 (3 and 4-year-
  olds: 'explore and talk about different forces they can feel'); Hood 1995, Cognitive Development 10: 577-598; Hood,
  Carey and Prasada 2000, Child Development 71(6): 1540-1554 (support); Driver, Squires, Rushworth and Wood-Robinson
  1994, Making Sense of Secondary Science (the idea that heavy things fall faster)."""
from dsl import T, U, C

FM = "Forces & Motion"

# ---------------------------------------------------------------- Science, ages 3-4 (falling)
T("y86_fall", C, FM, "Let go and it falls down", "3-4",
  "Know that when you let go of a thing it falls down to the ground, never up or sideways, because the Earth pulls it down (gravity); know that a thing stays up only while something holds it up (a table, a shelf, a hook, a string or a hand), and that it falls when the support is taken away; find that a ball dropped into a bendy tube comes out where the tube ends, not straight below where it went in; find that a big ball and a small ball let go at the same time land at the same time; and see that a flat sheet of paper or a feather floats down slowly because the air pushes on it, while the same paper scrunched into a ball drops fast (falling, support and air; DfE Development Matters 2021; Hood 1995; Hood, Carey and Prasada 2000; Driver et al. 1994).",
  ["Says that a dropped toy falls down to the ground, and that the Earth pulls it down",
   "Says what is holding a thing up (a table, a hook, a string) and predicts that it falls when that is taken away",
   "Looks for a ball at the end of a bendy tube, not straight below where it went in",
   "Finds that a big ball and a small ball dropped together land together, and that a flat paper floats down slower than a scrunched one"],
  "Stand on a safe step with {{name}} and drop two balls of different sizes at the same time: do they land together? Then drop a flat sheet of paper and the same sheet scrunched into a ball. Ask: 'Which one floats? Why does the flat one go slowly?' Point out what holds things up at home: the table holds the cup, the hook holds the coat.",
  [], [("ey_push_pull", "s", "Feeling pushes and pulls they make with their own hands comes before noticing the pull that makes everything fall down")])

# ---------------------------------------------------------------- foundation edge: the v1 topic that builds on it
U("y86_fall", "mt_GBY8enpzO0", "s", "Noticing that things always fall down when let go comes before naming that pull gravity, a force that acts without touching")
