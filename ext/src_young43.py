"""Wave 43 (3 Dec 2026): one new young Personal & Social topic, because the last six lessons were Maths 16-18, Science
9-11, English 11-14, Maths 4-5 and English 4-5 (with Personal & Social 6-7 before them), so young Personal & Social was
due by rotation, and every Personal & Social topic for ages 2-11 still in the ranker overlaps a lesson or has one. It
fills a gap, checked against lesson titles, key ideas, kid text and labs on 3 Dec 2026:
- Berries, leaves and mushrooms: ask before you eat what you find (Personal & Social, Responsible Decision-Making 4-5):
  never eat anything growing outside (berries, leaves, seeds, mushrooms) unless a trusted grown-up says it is safe
  food. Public Health England and the National Poisons Information Service ('Keep your child safe in the garden'):
  'Teach children not to eat anything that they find outside without checking with you first'; if a child has eaten
  part of a plant, take it away, help them spit out what is left, never make them sick, and take a sample of the plant
  when seeking advice (NHS 111 in the UK). RHS ('Potentially harmful garden plants'): 'If it is not a food plant, do not
  eat it', 'Teach children not to play with or eat growing plants'; serious plant poisoning is uncommon. Some poisonous
  berries look like food, garden plants can be harmful too, and birds can eat berries that make people ill.
  'Medicines and household products: ask first' (4-5) covers tablets and cleaners indoors; 'Mould and mushrooms
  (fungi)' (Science 5-7) is about what fungi are and has one 'never eat a wild mushroom' line; 'Exploring with my five
  senses' (2-3) mentions tasting only in a parent note. No lesson teaches the outdoor rule, look-alike berries, the
  birds myth or what to do if someone has eaten a plant."""
from dsl import T, U, C

RDM = "Responsible Decision-Making"

# ---------------------------------------------------------------- Personal & Social, ages 4-5 (plants and fungi outside)
T("y43_ask_before_eat", C, RDM, "Berries, leaves and mushrooms: ask before you eat what you find", "4-5",
  "Know the rule for things that grow outside: look, but never eat berries, leaves, seeds, flowers or mushrooms you find in a park, wood or garden, even a tiny taste, unless a trusted grown-up says it is safe food (PHE and National Poisons Information Service, 'Keep your child safe in the garden'; RHS 'If it is not a food plant, do not eat it'); some poisonous berries look like food you know, plants in your own garden can be harmful too, and a bird eating a berry does not make it safe for people; wash your hands after touching plants and mushrooms; and if you or a friend put one in your mouth, spit it out and tell a grown-up straight away, without trying to be sick, so the grown-up can take a piece of the plant and get help",
  ["Says the rule: look, do not eat, ask a grown-up first",
   "Knows that a berry that looks like food can still be harmful",
   "Explains that birds eating a berry does not make it safe for people",
   "Says what to do if someone eats a plant: spit it out and tell a grown-up straight away"],
  "On a walk, point to some berries on a bush and ask {{name}}: 'Can we eat these? Who decides? What would you do if a friend put one in their mouth?'",
  [], [("y10_medicine_safety", "h", "Asking first before eating a berry you find builds on asking first before touching medicines and cleaning products"),
       ("ey_tell_grownup", "s", "Telling a grown-up straight away is what to do if someone has eaten a plant")])

# ---------------------------------------------------------------- foundation edge: v1 topic that builds on it
U("y43_ask_before_eat", "mt_q3vRl4dddK", "s", "Everyday safety awareness includes the rule never to eat berries, leaves or mushrooms found outside without asking a grown-up")
