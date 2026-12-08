"""Wave 56 (6 Dec 2026): one new young Personal & Social topic, because the last six lessons were Personal & Social 6-7,
Science 14-16, Maths 4-5, Learning to Learn 9-11, English 4-6 and Science 12-14, so Maths and Personal & Social were
due by rotation, with ages 2-4 and 7-11 due, and the ranker holds no Personal & Social topic for ages 2-11 without a
lesson (every v1 one is built or marked skipped as an overlap). The Maths lesson this run is the v1 gap 'Calculating
Percentages' (10-11), which is already in the viewer graph.
Checked against lesson titles, key ideas, kid text and labs on 6 Dec 2026:
- First aid for small hurts: cuts, nosebleeds and burns (Personal & Social, Responsible Decision-Making 8-10): tell a
  grown-up and wash your hands first; a small cut or graze: press on it with a clean cloth until the bleeding stops,
  then rinse it with clean tap water, pat it dry and cover it with a plaster (NHS 'Cuts and grazes', reviewed April
  2026); a nosebleed: sit down and lean forward, not back, pinch the soft part of the nose just above the nostrils for
  10 to 15 minutes and breathe through the mouth, because tipping the head back sends blood down the throat (NHS
  'Nosebleed'); a burn or scald: hold it under cool running water for 20 minutes, and never put ice, butter, creams or
  a plaster on it (NHS 'Burns and scalds', reviewed March 2026; British Red Cross first aid for children); and get a
  grown-up to call 999 at once when bleeding will not stop, something is stuck in a cut, a nosebleed lasts longer than
  15 minutes or came after a hit to the head, or a burn is large, deep, on the face or from electricity or chemicals.
  'Calling 999 or getting a grown-up' (8-10) is how to make an emergency call and says 999 is not for minor bumps, but
  teaches no first aid; 'Hygiene: washing away germs' (6-7) is handwashing and sneezes; 'Helping safely in the
  kitchen' (6-7) keeps children away from hot and sharp things; 'Fireworks and sparklers' (6-7) mentions cooling a
  burn in one line. No lesson teaches what to do for a cut, a nosebleed or a burn."""
from dsl import T, P

RDM = "Responsible Decision-Making"

# ---------------------------------------------------------------- Personal & Social, ages 8-10 (first aid for small hurts)
T("y56_first_aid", P, RDM, "First aid for small hurts: cuts, nosebleeds and burns", "8-10",
  "Give simple first aid for small everyday hurts and tell a grown-up: wash your hands first; for a small cut or graze, press on it with a clean cloth until the bleeding stops, then rinse it with clean tap water, pat it dry and cover it with a plaster; for a nosebleed, sit down and lean forward (not back, which sends blood down the throat), pinch the soft part of the nose just above the nostrils for 10 to 15 minutes and breathe through the mouth; for a burn or scald, hold it under cool running water for 20 minutes and never put ice, butter, cream or a plaster on it; and know when it is not small: get a grown-up to call 999 when bleeding will not stop, something is stuck in a cut, a nosebleed lasts more than 15 minutes or came after a hit on the head, or a burn is large, deep, on the face, or from electricity or chemicals (NHS 'Cuts and grazes', 'Nosebleed' and 'Burns and scalds'; British Red Cross first aid for children)",
  ["Presses on a small cut with a clean cloth until it stops bleeding, then rinses, dries and covers it",
   "Leans forward and pinches the soft part of the nose for 10 to 15 minutes for a nosebleed, and does not tip the head back",
   "Cools a burn under cool running water for 20 minutes and says why ice, butter and plasters are wrong",
   "Picks out the hurts that need a grown-up to call 999 straight away"],
  "Next time there is a small cut or nosebleed at home, ask {{name}} to tell you the steps before you start: 'What do we do first? Head forward or back? How many minutes?'",
  [], [("y11_999", "s", "First aid for small hurts sits beside knowing when a hurt is too big and a grown-up must call 999"),
       ("ks1_hygiene", "s", "Washing hands before touching a cut and keeping the cut clean builds on knowing that germs spread")])
