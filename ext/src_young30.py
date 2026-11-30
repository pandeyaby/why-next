"""Wave 30 (28 Nov 2026): one new young topic, because Personal & Social for ages 2-4 was overdue and every young v1
Personal & Social topic without a lesson already overlaps an existing lesson. Checked against lesson titles, key ideas,
kid text and labs on 28 Nov 2026 (no lesson mentions a car seat, booster seat or seat belt):
- Buckling up in the car (Personal & Social, Responsible Decision-Making 3-4): 'Rules that keep us safe' (3-4) is
  hot things, stairs and holding hands; 'Crossing the road: stop, look, listen' (6-7) is being a pedestrian; 'If I
  get lost' (4-5) is busy places; 'Staying safe around dogs' (4-5) and 'Water safety with a grown-up' (6-7) are other
  settings. No lesson teaches being a safe passenger: your own car seat in the back on every trip, even a short one,
  never on a lap; a big puffy coat comes off before the straps go on (put it on backwards or use a blanket on top);
  the buckle clicks and a grown-up checks the straps are flat, not twisted, and snug; you stay buckled until the car
  has stopped and parked and a grown-up says, and you tell the grown-up if a strap comes undone instead of undoing it;
  and you get out on the pavement side with your grown-up. GOV.UK 'Child car seats: the law' (a child car seat until
  12 years old or 135 cm; rear-facing to over 15 months); RoSPA 'Child car seats' (every journey, no matter how short;
  straps tight and not twisted; remove bulky coats); NHTSA car seat guidance (children under 13 in the back seat);
  The Highway Code rules 100 and 102 (child restraints; get in through the door nearest the kerb) and rule 239 (passengers, especially children, get out on the side next to the kerb)."""

from dsl import T, U, P

RDM = "Responsible Decision-Making"

# ---------------------------------------------------------------- Personal & Social Development, ages 3-4 (car seats)
T("y30_car_seat", P, RDM, "Buckling up in the car", "3-4",
  "Ride in your own car seat in the back on every trip, even a short one, and never on a grown-up's lap; take a big puffy coat off before the straps go on and put it on top after; hear the buckle click and let a grown-up check the straps are flat, not twisted, and snug; stay buckled until the car has stopped and parked and a grown-up says, and tell the grown-up if a strap comes undone; and get out on the pavement side with your grown-up",
  ["Says that you use your car seat on every trip, even a short one",
   "Knows to take a puffy coat off before the straps go on",
   "Stays buckled until the car is parked and tells a grown-up if a strap comes undone"],
  "Before the next car trip, ask {{name}} to show you the car seat check: coat off, bottom back, straps on shoulders, click. Is {{name}} still buckled when you park?",
  [], [("ey_safety_rules", "s", "Car seat rules are some of the everyday rules that keep us safe")])

# ---------------------------------------------------------------- foundation edge: a v1 topic that builds on it
U("y30_car_seat", "mt_q3vRl4dddK", "s", "Everyday safety awareness builds on knowing how to ride safely in a car seat")
