"""Wave 76 (12 Dec 2026, ~5:53 AM run): two new young topics. The last three lessons were 8-9, 3-4 and 14-16, so both
lessons this run had to be aged 2-11; Learning to Learn, Personal & Social and Maths were next by rotation, with ages
5-7 due (the reversing-car topic starts at 6 because v1 already holds the Responsible Decision-Making age 5
cluster). Every young v1 and ext Learning to Learn, Personal & Social and Maths topic without a lesson is built or
skipped (re-checked this run: near doubles in 618, subitising in 249/1181, spreading out in 312/342, money in
688/1020, days of the week in 486/522, equity boxes in 203, inviting someone in 346/1068, interleaving in 551).
Checked against lesson titles, key ideas, kid text and labs on 12 Dec 2026:
- Driveways and car parks: a reversing car cannot see you (PSD, Responsible Decision-Making 6-7): 'Crossing the
  road: stop, look, listen' (6-7) is where and how to cross a road, and says parked vans hide a small child; 'Being
  seen near roads' (6-7) is bright and reflective clothes; 'Buckling up in the car' (3-4) is car seats; 'Rules that
  keep us safe' (3-4) is holding hands near roads. No lesson teaches that a car can go backwards, that white lights
  at the back and an engine sound mean it may be about to move, that a driver cannot see a small child in the big
  blind space behind a car (Kidsafe: up to 15 m in some cars, even with cameras), or that driveways and car parks are
  not places to play. Kidsafe Queensland 'Teach children to look, listen and stay clear: look for reversing lights,
  listen for car engines, stay away from cars that are moving, don't play near cars or on driveways'; Kidsafe SA
  'Supervise, Separate and See'; RoSPA 'Child on the Drive!'; Sydney Children's Hospitals Network 'Driveways and
  reversing cars'.
- Practise it different ways: varied practice (Learning to Learn 7-8): 'Getting better with practice' (4-5) says
  doing a thing again and again makes it easier; 'Mixing up practice: interleaving' (14-15) mixes different kinds of
  problem so you choose a method; 'Transferring Skills' (8-9) spots the same trick under different surfaces; 'Too
  easy, just right, too hard' (6-7) picks a level. No lesson teaches varied practice of one skill: practising the
  same skill in a few different ways around the target (nearer and further, bigger and smaller, different words,
  places or voices) helps you do it in new ways, and in Kerr and Booth's (1978) bean-bag study 8-year-olds who
  practised at 2 and 4 feet hit a 3-foot target better than children who practised only at 3 feet; varied practice
  feels harder and scores lower while you practise, but helps later; vary around the target, not wildly away from
  it; and get the basic move first."""
from dsl import T, P, M

RDM = "Responsible Decision-Making"
LL = "Learning to Learn"

# ---------------------------------------------------------------- Personal & Social, ages 6-7 (reversing cars, driveways and car parks)
T("y76_reversing", P, RDM, "Driveways and car parks: a reversing car cannot see you", "6-7",
  "Stay safe around cars that are parking or backing out: a car can go backwards as well as forwards; white lights at the back of a car and the sound of its engine mean it may be about to move, so stay well away; a driver cannot see a small child in the big blind space behind a car (in some cars it is up to 15 metres long, and cameras and sensors can still miss a child), so 'I can see the car' does not mean 'the driver can see me'; driveways and car parks are for cars, not for playing, chasing a ball or hiding; in a car park, hold a grown-up's hand and walk along the side, not behind parked cars; when someone is driving off, wave goodbye from a safe place next to a grown-up, never from the driveway (Kidsafe Queensland: look for reversing lights, listen for car engines, stay away from cars that are moving, do not play near cars or on driveways; Kidsafe SA: Supervise, Separate and See; RoSPA, Child on the Drive!).",
  ["Says that white lights at the back of a car and an engine sound mean the car may be about to move backwards",
   "Says that a driver cannot see a small child behind a car, even when the child can see the car",
   "Chooses a safe place to wave goodbye, next to a grown-up and away from the driveway",
   "Holds a grown-up's hand and walks along the side of a car park, not behind cars, and never plays on a driveway"],
  "Next time you walk through a car park with {{name}}, play 'spot the white lights': which cars might be about to back out? Then sit {{name}} in the driver's seat of a parked car and let a grown-up crouch behind it: can {{name}} see them in the mirrors?",
  [], [("mt_q3vRl4dddK", "h", "Knowing basic safety rules about roads and who the trusted grown-ups are comes before the special danger of a car backing out of a driveway or a parking space"),
       ("ey_safety_rules", "s", "Holding a grown-up's hand near roads comes before knowing why a reversing car is dangerous in a driveway or car park"),
       ("y30_car_seat", "s", "Knowing how to stay safe inside a car comes before staying safe around cars that are moving"),
       ("y27_lost", "s", "Staying close to a grown-up in a busy place comes before holding hands and walking along the side of a car park")])

# ---------------------------------------------------------------- Learning to Learn, ages 7-8 (varied practice)
T("y76_vary_practice", M, LL, "Practise it different ways: varied practice", "7-8",
  "Use varied practice: when you practise one skill, practise it in a few different ways around what you want to get good at (nearer and further, bigger and smaller, different words, places or voices) instead of the exact same way every time; varied practice helps you do the skill in new ways you have not practised, and in Kerr and Booth's (1978) bean-bag study 8-year-olds who practised throwing at 2 and 4 feet hit a 3-foot target better than children who had practised only at 3 feet; the same idea helps with words and puzzles (Goode, Geraci and Roediger 2008: practising different jumbles of a word beat solving one jumble three times); varied practice feels harder and gets fewer right while you practise, but helps more later, so do not judge it by how practice feels; vary around the target, not wildly away from it, and learn the basic move first.",
  ["Says that practising a skill in a few different ways helps you do it in new ways",
   "Plans practice that varies around the target (nearer and further) rather than the same way every time or far away from it",
   "Says that varied practice can feel harder and score lower during practice but helps later",
   "Gives an example of varying practice for a school skill, such as writing a spelling in different sentences"],
  "When {{name}} practises a skill, such as throwing a ball, writing a letter or a times-table fact, ask: 'How could we change it a little each time?' Try a bit nearer and a bit further, bigger and smaller, or the fact written three different ways, then test the in-between one together.",
  [], [("ey_practice", "h", "Knowing that practice makes a skill easier comes before choosing how to practise so it works in new ways too"),
       ("y70_just_right", "s", "Picking a just-right level comes before changing the level a little each try, nearer and further")])
