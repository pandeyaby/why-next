"""Wave 92 (17 Dec 2026, ~6 AM run): two new topics aged 2-11, Maths 4-5 and Personal & Social 8-10. The midnight run
named Maths, Learning to Learn and Personal & Social, and ages 2-4, 7-11 and 16-18, as due next, with Maths first.
Every unbuilt young v1 Maths topic overlaps an existing lesson, and every v1 Personal & Social and Learning to Learn
topic for ages 2-11 already has a lesson, so both are new.
Checked against lesson titles, key ideas, kid text and labs on 17 Dec 2026:
- Counting things you cannot move: rows, circles and scattered (Maths 4-5): 'One-to-one counting' (4-6: touch once,
  say one word, last number is how many), 'Counting up to five things' (3-4), 'Counting objects to 20' (5-6),
  'Moved, not changed' (conservation) and 'Counting claps, jumps and sounds' (counting things that vanish). None
  teaches how to keep track when the things cannot be moved into a line (a picture, ducks on a pond, biscuits stuck
  on a plate): in a row, start at one end and go along; in a circle, mark the one you start on so you know when to
  stop, because there is no end; scattered, mark or tick each one as you count it, or go across in lines like
  reading, so none is missed and none is counted twice; and the last number still tells how many, whichever one you
  start on. Arrangement makes counting harder in a known order (line, array, circle, scattered): CCSS K.CC.B.5
  ('count to answer "how many?" questions about as many as 20 things arranged in a line, a rectangular array, or a
  circle, or as many as 10 things in a scattered configuration'); Potter and Levy (1968) Child Development 39(1):
  265-272; Fuson (1988) Children's Counting and Concepts of Number, Springer (keeping-track errors); Gelman and
  Gallistel (1978); DfE (2021) Development Matters (count objects, actions and sounds).
- Riding a bike on the road: look behind, ride out from the edge, signal and turn (Personal & Social 8-10):
  'Wearing a helmet that fits' (6-7), 'Crossing the road: stop, look, listen' (6-7), 'Being seen near roads' (6-7)
  and 'Driveways and car parks' (6-7) are about walking or the helmet. No lesson teaches riding on the road, as in
  Bikeability Level 2 (usually taught from Year 5, so it is placed at 8-10, just before): ride on the same side as the traffic, going the same way; ride about a
  metre out from the kerb (the secondary position), not in the gutter, and move to the middle of the lane (the
  primary position) at junctions and where it is too narrow for a car to pass safely; pass parked cars a car door's
  width away; look behind as soon as you see a junction ahead and before you move out; signal with the arm on the
  side you are turning to, if anyone needs to know, then put both hands back on the handlebars to turn; take a last
  look over your shoulder just before turning; and never ride up the inside of a lorry at a junction. DfT (2019)
  National Standard for Cycle Training; Bikeability Trust (2023-2024) activity templates 14-16; The Highway Code
  rules 59-82 (rule 67 look all around and signal, rule 72 road positioning)."""
from dsl import T, U, P

CC, RDM = "Counting & Cardinality", "Responsible Decision-Making"

# ---------------------------------------------------------------- Mathematics, ages 4-5 (keeping track when counting)
T("y92_count_track", P, CC, "Counting things you cannot move: rows, circles and scattered", "4-5",
  "Count a group of things that cannot be moved into a line, such as ducks on a pond, biscuits on a plate or stars in a picture, without missing any or counting any twice: in a row, start at one end and go along to the other; in a circle, mark or remember the one you start on, because a circle has no end, and stop when you get back to it; when things are scattered, mark or tick each one as you count it, or go across in lines like reading, top to bottom; any one can be first, and the last number you say still tells how many (keeping track, one-to-one correspondence, cardinal principle, row, circle, scattered; CCSS K.CC.B.5 line, array, circle and scattered configurations; Potter and Levy 1968; Fuson 1988; DfE Development Matters 2021).",
  ["Counts a row of up to 10 pictures by starting at one end",
   "Counts things in a circle by marking the first one and stopping when it comes back round",
   "Counts up to 10 scattered things by marking each one, so none is missed or counted twice",
   "Spots a puppet's counting slip: missing one, counting one twice, or going round a circle again"],
  "Draw 7 spots in a circle on paper. Ask {{name}} to count them. Do they stop when they get back to the first one? Then scatter 8 buttons on a picture you cannot move and ask how they will make sure every one gets counted just once.",
  [], [("mt_WcfaSfVT33", "h", "Touching each thing once and saying one number for it comes before keeping track of which things are already counted"),
       ("ey_count_five", "h", "Counting a small group of up to five comes before counting bigger groups set out in rows, circles and scatters")])
U("y92_count_track", "mt_yqAL6O5i_v", "s", "Keeping track of which things are counted, in rows, circles and scatters, comes before counting groups of up to 20")

# ---------------------------------------------------------------- Personal & Social, ages 8-10 (cycling on the road)
T("y92_bike_road", P, RDM, "Riding a bike on the road: look behind, ride out from the edge, signal and turn", "8-10",
  "Ride a bike safely on a quiet road, as taught in Bikeability Level 2: ride on the same side of the road as the traffic and in the same direction, never facing it; ride about a metre out from the kerb (the secondary position), not in the gutter where there are drains and drivers squeeze past, and move to the middle of the lane (the primary position) at junctions and where the road is too narrow for a car to pass safely; pass parked cars a car door's width away; look behind as soon as you see a junction ahead and before you move out or turn; signal with the arm on the side you are turning to if anyone needs to know, then put both hands back on the handlebars to turn; take a last look over your shoulder just before you turn; and never ride up the inside of a lorry or bus at a junction (rear observation, road position, primary and secondary position, hand signals; DfT 2019 National Standard for Cycle Training; Bikeability Trust activity templates; The Highway Code rules 59-82).",
  ["Says which side of the road to ride on and that you never ride facing the traffic",
   "Chooses about a metre out from the kerb on a quiet straight road, and the middle of the lane at a junction",
   "Puts the steps for a turn in order: look behind, position, signal if needed, both hands back, last look, turn",
   "Gives the right arm signal for a turn and says why you do not ride alongside a lorry at a junction"],
  "On a quiet road or in the park, ride behind {{name}} and ask them to talk you through a left turn out loud: 'Look behind, move out, signal, both hands, last look, turn.' Check they look behind before they move out, not after.",
  [], [("y95_learn_ride", "h", "Learning to balance, pedal and brake comes before riding a bike on the road"),
       ("y34_helmet", "h", "Wearing a helmet that fits comes before riding a bike on the road"),
       ("y13_road", "s", "Stopping, looking and listening for traffic on foot comes before looking behind for traffic on a bike"),
       ("y41_be_seen", "s", "Being bright by day and reflective at night so drivers can see you comes before choosing a road position where drivers can see you")])
