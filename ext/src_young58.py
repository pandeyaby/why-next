"""Wave 58 (7 Dec 2026): one new young topic, because the last six lessons were Science 12-14, Maths 10-11, Personal &
Social 8-10, English 4-7 and Learning to Learn 6-8 (and English 4-6 before them), so Science and Maths or Personal &
Social were due by rotation, with ages 2-4 due; every young ranker Maths topic overlaps a built lesson and the ranker
holds no Personal & Social topic for ages 2-11 without a lesson.
Checked against lesson titles, key ideas, kid text and labs on 7 Dec 2026:
- Small things stay out of mouths, noses and ears (Personal & Social, Responsible Decision-Making 3-4): only food and
  drink go in your mouth, and only when a grown-up gives it and you are sitting down; small things such as coins,
  beads, marbles, buttons, pen lids and little toy parts stay out of mouths, because they can get stuck in the throat
  and stop you breathing (CAPT 'Safe from choking': anything smaller than a 2p coin can choke a young child); nothing
  goes up your nose or in your ears, even a tiny bead or a pea, and if something gets stuck you tell a grown-up and do
  not poke it (NHS 'What to do if your child has an accident': leave it where it is, you may push it further in; St
  John Ambulance); tiny round shiny batteries (button batteries) and small magnets are never touched: give them to a
  grown-up, and if anyone swallows one, tell a grown-up straight away even if they feel fine (NHS: call 999 or go to
  A&E straight away; CAPT 'Button batteries: in an emergency': do not wait for symptoms). 'Medicines and household
  products: ask first' (4-5) is about tablets and cleaners; 'Berries, leaves and mushrooms' (4-5) about plants found
  outside; 'Rules that keep us safe' (3-4) covers roads, running indoors and hot things; 'Hygiene' (5-7) is germs and
  hand washing; 'Calling 999 or getting a grown-up' (7-9) mentions choking only as a reason to call. No lesson teaches
  the mouth, nose and ear rule, the small-things test or button batteries and magnets."""
from dsl import T, U, C

RDM = "Responsible Decision-Making"

# ---------------------------------------------------------------- Personal & Social, ages 3-4 (small things and choking)
T("y58_small_things", C, RDM, "Small things stay out of mouths, noses and ears", "3-4",
  "Know the body rule for small things: only food and drink go in your mouth, given by a grown-up while you sit down to eat; small things such as coins, beads, marbles, buttons, pen lids, stones and little toy parts never go in your mouth, because they can get stuck in your throat and stop you breathing (CAPT 'Safe from choking': anything smaller than a 2p coin can choke a young child); nothing goes up your nose or into your ears, not even a tiny bead or a pea, and if something gets stuck you tell a grown-up and do not poke at it (NHS 'What to do if your child has an accident': leave it where it is, as you may push it further in); and tiny round shiny batteries (button batteries) and small magnets are never picked up: leave them, tell a grown-up, and if anyone swallows one a grown-up must get help straight away, even if the child feels fine (NHS: call 999 or go to A&E straight away; CAPT button batteries)",
  ["Sorts things into food that can go in the mouth and small things that never go in the mouth",
   "Says that nothing goes up the nose or into the ears, and to tell a grown-up if something gets stuck",
   "Knows to leave a tiny round battery or magnet and tell a grown-up, and to tell straight away if someone swallows one, even if they feel fine",
   "Says why small things are dangerous: they can get stuck in the throat and stop you breathing"],
  "At home, pick up a coin, a button and a grape and ask {{name}}: 'Which ones can go in your mouth? Where do the others go? What would you do if your friend put a bead up their nose?'",
  [], [("ey_safety_rules", "s", "The small-things rule is one more safety rule with a reason, like holding hands by the road"),
       ("ey_my_body", "s", "Naming the mouth, nose and ears comes before learning what must never go into them")])

# ---------------------------------------------------------------- foundation edge: v1 topic that builds on it
U("y58_small_things", "mt_q3vRl4dddK", "s", "Everyday safety awareness includes keeping small things, button batteries and magnets out of mouths, noses and ears")
