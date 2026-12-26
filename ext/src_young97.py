"""Wave 97 (23 Dec 2026, ~midnight run): two new topics aged 5-6, Maths 5-6 and Science 5-6. The previous run (~evening,
18 Dec) built English 3-4 and Personal & Social 4-5, so Maths, Science and Learning to Learn are due by rotation, and
both lessons are aged 2-11 (the last six lessons are 6 of 6 ages 2-11). Every unbuilt young v1 Maths and Science topic
is built or skipped as an overlap, so both are new.
Checked against lesson titles, key ideas, kid text and labs on 23 Dec 2026:
- Half of a number: two equal groups (Maths 5-6): 'Doubles to double 5' (4-5, flagdoubles: a double is two groups the
  same), 'What is a half?' (89, starter, halves of a shape), 'Finding halves and quarters' (90, starter), 'Splitting
  shapes into equal parts' (7-8), 'More equal shares, smaller shares' (6-7), 'Odd and even numbers' (6-7: even numbers
  share fairly into two), 'Dividing by sharing equally' (08, starter) and 'Fractions of amounts' (6-7, starter). No
  young lesson teaches finding half of a number (half of a quantity): share the things one at a time between two
  groups, one for this group, one for that group; if both groups get the same number, each group is half; half of an
  even number is a whole number (half of 8 is 4), an odd number leaves one over; half of a double is the number you
  doubled; and two halves make the whole. DfE (2021) Development Matters, Mathematics, Reception: 'Explore and
  represent patterns within numbers up to 10, including evens and odds, double facts and how quantities can be
  distributed equally'; DfE (2013) NC Mathematics Year 1 (solve problems including halving).
- Soaks up or keeps out? Absorbent and waterproof materials (Science 5-6): 'Hard, soft, rough and smooth' (3-4,
  flagtouch), 'Describing material properties' (93, starter: one line 'Does water soak in?'), 'Choosing the right
  material' (94, starter: umbrella waterproof), 'Weather and what to wear' (3-4: a raincoat is waterproof),
  'Floating and sinking' and 'Wet things dry'. No lesson lets children test and compare how materials behave with
  water: an absorbent material soaks water up (paper towel, sponge, cotton cloth), a waterproof material keeps water
  out (plastic, rubber, a waxed coat) so the water sits on top in drops or runs off; a material can soak up water even
  if it is hard or soft; and we pick the material for the job: absorbent to dry or wipe, waterproof to keep things dry.
  DfE (2013) NC Science Year 1 Everyday materials: 'describe the simple physical properties of a variety of everyday
  materials'; DfE (2021) Development Matters, Understanding the World.
"""
from dsl import T, U, C

AS, MM = "Addition & Subtraction", "Matter & Materials"

# ---------------------------------------------------------------- Mathematics, ages 5-6 (half of a number)
T("y97_half_number", C, AS, "Half of a number: two equal groups", "4-6",
  "Find half of a number by sharing the things one at a time between two groups, one for this group, one for that group; if both groups get the same number, each group is half; half of an even number is a whole number, like half of 8 is 4, but an odd number like 7 leaves one over; half of a double is the number you doubled, so half of 6 is 3 because double 3 is 6; two halves make the whole again, so 4 and 4 make 8 (half, halving, equal groups, share, even, odd, double; DfE Development Matters 2021 Mathematics Reception; NC Mathematics Year 1).",
  ["Shares a set of things one at a time between two groups",
   "Finds half of an even number up to 12 by sharing equally",
   "Says that an odd number leaves one over when shared between two",
   "Uses a double fact to find half, and puts two halves back to make the whole"],
  "Share {{name}}'s grapes or crackers onto two plates, one at a time. Ask, 'Do both plates have the same? Then how many is half?'",
  [], [("y8_doubles", "h", "Knowing doubles helps find half of a number, because half of a double is the number you doubled")])
U("y97_half_number", "mt_0u4KLbvBa1", "s", "Finding half of a number by sharing into two equal groups comes before seeing that even numbers split into two equal groups")

# ---------------------------------------------------------------- Science, ages 5-6 (absorbent and waterproof)
T("y97_soak", C, MM, "Soaks up or keeps out? Absorbent and waterproof materials", "4-6",
  "Test what happens when water lands on a material: an absorbent material soaks the water up, like a paper towel, a sponge or a cotton cloth, and goes wet; a waterproof material keeps the water out, like plastic, rubber or a waxed coat, so the water sits on top in drops or runs off; being hard or soft does not tell you, because a soft teddy and a hard cracker can both soak up water; pick the material for the job: absorbent to dry or wipe up, waterproof to keep things dry (absorbent, waterproof, soak up, drops, material; DfE National Curriculum Science Year 1 everyday materials; DfE Development Matters 2021).",
  ["Tests a material with a few drops of water and says whether it soaks up or keeps out",
   "Sorts materials into absorbent and waterproof",
   "Explains that hard or soft does not tell whether a material soaks up water",
   "Picks an absorbent material to dry or wipe and a waterproof material to keep things dry"],
  "Put a few drops of water on a paper towel, a plastic bag and a sponge with {{name}}. Ask, 'Which one soaked the water up? Which one kept it out?'",
  [], [("ey_materials_feel", "h", "Describing how things feel, hard or soft, comes before testing what happens when water lands on a material")])
U("y97_soak", "mt_rTn43s8RNX", "s", "Testing which materials soak up water and which keep it out comes before choosing a material whose properties suit the job")
