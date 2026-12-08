"""Wave 45 (3-4 Dec 2026): one new young Maths topic and one new young Science topic, because the last six lessons were
Maths 4-5, English 4-5, Personal & Social 4-5, Maths 13-15, Learning to Learn 8-9 and Science 14-16, so young Maths and
young Science were due by rotation, and every young Maths and Science topic the ranker still holds overlaps an existing
lesson (checked on 3 Dec 2026: Positional Language ~ 253 flagprep, already skipped; Evaporation and condensation ~
'Evaporation and the water cycle' and 'Cloud Types'; Bees and pollination ~ 'Pollination & Seed Dispersal'; Balanced
Diet & Food Groups ~ 'Eating, sleeping and moving to grow' and 'Animal Nutrition'). Both fill a gap, checked against
lesson titles, key ideas, kid text and labs on 3 Dec 2026:
- Numbers that count and numbers that are names (Maths, Counting & Cardinality 4-5): number words and numerals are
  used in different contexts (Fuson 1988, 'Children's Counting and Concepts of Number'; Wiese 2003): a cardinal number
  tells how many (3 ducks), an ordinal number tells a place in order (2nd in the race), and a nominal number is only a
  name or label (the number 7 bus, door number 12, a footballer's shirt 9): it does not tell how many, and a bigger name
  number does not mean a bigger or better thing (Montague-Smith and Price 2012, 'Mathematics in Early Years Education';
  QCAA kindergarten research insights 'Exploring number'). Children meet numerals in the environment long before they
  know which ones are counts (Development Matters 2021, 3-4: 'link numerals and amounts'). 'Matching numerals 1 to 5 to
  groups' (4-5, flagnumer) only teaches numerals as counts; 'First, second, third (ordinal numbers)' is position only;
  'Reading signs and logos around us' (English) only says to look for the bus and door number; 'Types of data' (11+)
  names shirt and phone numbers as labels in one line. No lesson teaches telling a count from a name number.
- Where our food comes from: plants and animals (Science, Ecosystems & Habitats 5-6): almost every food comes from a
  plant or an animal (not water or salt; mushrooms are fungi), even when a factory has changed it: bread and pasta are made from wheat, chips from potatoes, jam from
  fruit, popcorn from maize (plants); cheese and yoghurt are made from milk, eggs come from hens, honey from bees, fish
  fingers from fish (animals); and the animals eat plants, so cows eat grass to make milk. National Curriculum Year 2
  'Living things and their habitats': 'describe how animals obtain their food from plants and other animals, using the
  idea of a simple food chain'; KS1 Design and Technology 'understand where food comes from'. Misconceptions are
  documented: in the British Nutrition Foundation 2017 Healthy Eating Week survey of 5,040 UK children, 29% of 5- to
  7-year-olds said cheese comes from plants, 22% said pasta comes from animals, 20% said chips come from animals and
  18% said fish fingers are made from chicken. 'Herbivores, Carnivores & Omnivores' (5-6) is what animals eat; 'Wild,
  Farm & Pet Animals' says only that farm animals are kept for food, wool or eggs; 'Everyday foods from rainforests'
  (5-7) is chocolate, bananas and vanilla from rainforest plants; 'Simple Food Chains' (6-7) has no human foods. No
  lesson teaches tracing everyday foods back to a plant or an animal."""
from dsl import T, U, C

CC, EH = "Counting & Cardinality", "Ecosystems & Habitats"

# ---------------------------------------------------------------- Maths, ages 4-5 (count numbers and name numbers)
T("y45_num_names", C, CC, "Numbers that count and numbers that are names", "4-5",
  "Know that numbers are used in different ways: some numbers tell how many (3 ducks, 4 candles on a cake for a fourth birthday), and you can check them by counting; some numbers are only names or labels (the number 7 bus, door number 12, a footballer's shirt number 9, a locker number), so they do not tell how many and counting does not check them (the number 7 bus is one bus); a bigger name number does not mean a bigger, faster or better thing (bus 10 is not bigger than bus 2); and a number with 1st, 2nd or 3rd tells a place in order, which is different again",
  ["Says whether a number in a picture tells how many or is a name",
   "Checks a 'how many' number by counting, and says that counting a name number does not work",
   "Says that a bigger name number, such as bus 10, is not a bigger or better thing",
   "Finds a number that is a name on a walk, such as a door or bus number"],
  "On a walk, point to a door number or a bus number. Ask {{name}}: 'Does this number tell us how many, or is it a name?' Then count something together, like the birds on a fence, to see a number that tells how many.",
  [], [("ey_numerals", "h", "Knowing that a numeral can tell how many comes before telling a count apart from a number that is only a name"),
       ("y8_ordinal", "s", "First, second and third already show that a number can tell a place in order, not how many"),
       ("mt_WcfaSfVT33", "s", "Counting one thing at a time is how you check a number that tells how many")])

# ---------------------------------------------------------------- Science, ages 5-6 (food from plants and animals, NC Y2)
T("y45_food_from", C, EH, "Where our food comes from: plants and animals", "5-6",
  "Know that almost all our food comes from plants or animals, even when it has been changed to make it (water and salt come from neither, and mushrooms are fungi): bread and pasta are made from wheat (a plant), chips from potatoes that grow under the ground, jam from fruit and popcorn from maize; cheese and yoghurt are made from milk (from cows, goats or sheep), eggs come from hens, honey is made by bees and fish fingers are made from fish; trace a food back step by step (cheese, then milk, then a cow); know that the animals eat plants too, so a cow eats grass to make milk, which makes a simple food chain with people at the end; and know that what a food looks like, or the shop and the packet, does not tell you where it comes from",
  ["Sorts everyday foods into made from a plant and made from an animal",
   "Traces a food back step by step, such as cheese, then milk, then a cow",
   "Says that bread and pasta come from wheat, a plant, and cheese comes from milk, from an animal",
   "Says that the animal ate plants, such as a cow eating grass"],
  "At a meal, pick one food on the plate and ask {{name}}: 'Did this come from a plant or an animal? What was it before?' Keep going back: cheese, milk, cow, grass.",
  [], [("ey_living_things", "s", "Knowing plants and animals are living things comes before learning that all our food comes from them"),
       ("ey_growing_body", "s", "Knowing we need food to grow comes before asking where each food comes from"),
       ("mt_muxjw0fxxN", "s", "Knowing that farm animals are kept for food, wool or eggs comes before tracing which foods come from which animal"),
       ("mt_13CtLTcWUB", "s", "Knowing what animals eat explains why the cow that gives us milk eats grass, a plant")])


# ---------------------------------------------------------------- foundation edge: a v1 topic that builds on the new maths topic
U("y45_num_names", "mt__YRJ23GuIK", "s", "Saying which numeral is greater only makes sense for numbers that tell how many, not for names like the number 7 bus")
