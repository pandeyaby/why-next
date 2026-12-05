"""Wave 49 (5 Dec 2026): one new young Personal & Social topic, because the last six lessons were Personal & Social
6-7, Maths 15-17, Learning to Learn 9-10, Science 8-11 and English 4-5, so young Personal & Social was due by rotation,
and the ranker holds no Personal & Social topic for ages 2-11 without a lesson. It fills a gap, checked against lesson
titles, key ideas, kid text and labs on 5 Dec 2026:
- Playing safely at the playground: swings, slides and climbing (Personal & Social, Responsible Decision-Making 4-5):
  walk wide around moving swings, never close in front of or behind them; sit down on a swing, one child on each seat,
  hold on with both hands and wait until it stops before getting off; on a slide wait until the child in front has got
  off at the bottom, go down sitting up and feet first, one at a time, and never climb up the slide part; take off a
  bike helmet, scarf, necklace or anything with cords before climbing, because they can catch on the frame and pull
  tight round the neck; feel a metal slide with your hand on a hot, sunny day before going down, because it can burn;
  and tell a grown-up about broken equipment or if someone gets hurt. U.S. Consumer Product Safety Commission, Public
  Playground Safety Handbook (2015) and 'Outdoor Home Playground Safety Handbook'; RoSPA play safety advice; Nemours
  KidsHealth 'Playground Safety'. 'Rules that keep us safe' (3-4) is roads, walking inside and hot things; 'Rules and
  agreements exist' (5-7) mentions taking turns on the swing only as fairness; 'Wearing a helmet that fits' (6-7) is
  cycling and does not say to take the helmet off to climb. No lesson teaches playground safety."""
from dsl import T, U, C

RDM = "Responsible Decision-Making"

# ---------------------------------------------------------------- Personal & Social, ages 4-5 (playground safety)
T("y49_playground", C, RDM, "Playing safely at the playground: swings, slides and climbing", "4-5",
  "Play safely on playground equipment: walk wide around moving swings, never close in front of or behind them, because a swing comes back fast and hard; sit down on a swing, one child on each seat, hold on with both hands, and wait until it has stopped before you get off; on a slide, wait until the child in front has got off at the bottom, go down sitting up and feet first, one at a time, and never climb up the slide part; take off a bike helmet, scarf, necklace or top with cords before you climb or slide, because they can catch on the equipment and pull tight round your neck; on a hot, sunny day feel a metal slide with your hand first, because it can get hot enough to burn; and tell a grown-up if something is broken or someone gets hurt (U.S. Consumer Product Safety Commission, Public Playground Safety Handbook 2015; RoSPA play safety advice)",
  ["Walks wide around moving swings instead of close in front or behind",
   "Waits until the slide is clear and goes down sitting up, feet first",
   "Takes off a bike helmet, scarf or cords before climbing",
   "Says to feel a metal slide on a hot day and to tell a grown-up about broken equipment"],
  "At the playground, stand by the swings with {{name}} and ask: 'Where is the safe way to walk past? What do we take off before we climb? How do you know the slide is clear?'",
  [], [("ey_safety_rules", "h", "Playground rules are more of the rules that keep us safe, with a reason for each one"),
       ("ey_waiting", "s", "Waiting for the child in front to get off the slide is waiting for your turn"),
       ("ey_tell_grownup", "s", "Telling a grown-up straight away is what to do when equipment is broken or someone gets hurt")])

# ---------------------------------------------------------------- foundation edge: v1 topic that builds on it
U("y49_playground", "mt_q3vRl4dddK", "s", "Everyday safety awareness includes knowing the safe way to use swings, slides and climbing frames")
