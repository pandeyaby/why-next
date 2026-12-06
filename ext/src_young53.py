"""Wave 53 (5 Dec 2026): one new young Personal & Social topic, because the last six lessons were Maths 4-6, English
4-5, Science 4-6, Learning to Learn 4-6, English 8-10 and Maths 13-14, so Science and Personal & Social were due by
rotation, with ages 5-7 due, and the ranker holds no Personal & Social topic for ages 2-11 without a lesson (every v1
one is built or marked skipped as an overlap). The Science lesson this run is the v1 gap 'Sulfur dioxide, nitrogen
oxides and particulates from fuels' (14-16), which is already in the viewer graph.
Checked against lesson titles, key ideas, kid text and labs on 5 Dec 2026:
- Railways and level crossings: wait until the lights stop (Personal & Social, Responsible Decision-Making 6-7): the
  railway is crossed only at a level crossing (or a bridge or subway), never anywhere else on the track; at a crossing
  with lights, an alarm or barriers, stop behind the line when the lights flash, the alarm sounds or the barriers come
  down, and do not cross until the lights have gone out and the barriers are fully up (UK Highway Code Rule 34; 'Know
  your traffic signs': 'When the barriers rise, do not proceed until the signals go out'); when one train has gone by,
  the lights may keep flashing and the alarm may change its sound, because another train is coming, maybe from the
  other way (Highway Code Rules 34 and 293; Network Rail: 'Never assume it is safe because a train has just passed');
  never go round or under a barrier; at a crossing with no lights, stop, look both ways and listen with a grown-up;
  trains cannot swerve and take a long way to stop (about a mile at 80 mph, Network Rail 'No Second Chances' 2026); trains
  can be quieter than you think; and never play on or near the track, because some rails and wires carry electricity
  that is always on. Network Rail footpath crossing guide (2025); Operation Lifesaver (USA) 'See tracks? Think train!'.
  'Crossing the road: stop, look, listen' (6-7) is the Green Cross Code for roads and does not mention trains, lights
  that keep flashing for a second train or barriers; 'Being seen near roads' (6-7) is clothing; 'Rules that keep us
  safe' (3-4) is holding hands near roads; 'Using electricity safely' (Science) is sockets and appliances at home. No
  lesson teaches railway or level-crossing safety."""
from dsl import T, P

RDM = "Responsible Decision-Making"

# ---------------------------------------------------------------- Personal & Social, ages 6-7 (railways and level crossings)
T("y53_level_crossing", P, RDM, "Railways and level crossings: wait until the lights stop", "6-7",
  "Cross a railway safely with a grown-up: only cross at a level crossing (or a bridge or subway), never anywhere else on the track; when the red lights flash, the alarm sounds or the barriers come down, stop and wait behind the line; a train cannot swerve and takes a long way to stop, about a mile at 80 mph (Network Rail), so never try to beat it; when a train has gone by, keep waiting if the lights are still flashing or the alarm changes its sound, because another train is coming, maybe from the other way (UK Highway Code Rules 34 and 293); cross only when the lights have gone out and the barriers are all the way up; never go round or under a barrier; at a crossing with no lights, stop, look both ways and listen; trains can be quieter than you think; and never play on or near the track, because some rails and wires carry electricity that is always on (Network Rail footpath crossing guide 2025; Operation Lifesaver 'See tracks? Think train!')",
  ["Stops behind the line when the lights flash, the alarm sounds or the barriers come down",
   "Keeps waiting after a train has passed while the lights still flash, because another train may be coming",
   "Crosses only when the lights are off and the barriers are all the way up, never round or under a barrier",
   "Says that trains cannot swerve or stop quickly and that the track is never a place to play"],
  "Next time you wait at a level crossing (or watch one in a video), ask {{name}}: 'The train has gone. Can we go yet? What are the lights doing? What do the barriers need to do first?'",
  [], [("y13_road", "h", "Crossing a railway builds on stopping, looking and listening at the road, adding lights, barriers and a second train"),
       ("ey_safety_rules", "s", "Waiting at a level crossing is one more rule that keeps us safe, with a reason for it"),
       ("ey_waiting", "s", "Waiting behind the line until the lights stop is waiting even when you want to go")])
