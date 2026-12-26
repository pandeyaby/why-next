"""Wave 95 (18 Dec 2026, ~6 AM run): two new topics aged 5-7, Personal & Social 6-7 and Learning to Learn 5-6. The last
four lessons were all ages 3-4 (Using a tool to reach it, Cooking changes food, Which holds more?, What is happening
now?), so ages 5-7 are due, and the midnight note's rotation left Personal & Social and Learning to Learn. Every v1
Personal & Social and Learning to Learn topic for ages 2-11 is built or skipped as an overlap, so both are new.
Checked against lesson titles, key ideas, kid text and labs on 18 Dec 2026:
- Learning to ride a bike: push, glide, balance, then pedal (Personal & Social 6-7): 'Wearing a helmet that fits'
  (6-7: how a helmet sits and straps), 'Riding a bike on the road: look behind, ride out from the edge, signal and
  turn' (8-10: road position, signals, turns), 'Getting better with practice' (4-5: practice in general) and 'Playing
  safely at the playground'. No lesson teaches learning to ride: a balance bike or a bike with the pedals off lets a
  child learn balance first, by pushing with the feet and gliding with both feet up; look ahead, not down at the front
  wheel; small steering moves keep the bike up; then add pedalling, starting with one pedal up ready to push; learn the
  brakes and practise stopping; ride away from roads and car parks, with a grown-up, wearing a helmet. Bikeability
  Balance (learn to ride: balance before pedals); DfE (2013) PE KS1.
- Putting steps in order: first, next, then, last (Learning to Learn 5-6): 'Remembering what comes next' (3-4: daily
  routines), 'Following two-step instructions' (3-4), 'Giving clear instructions' (English 4-5: writing instructions),
  'Talking myself through it (self-talk)' (4-6: saying the next step) and 'Remembering to do something later'. No
  lesson teaches ordering the steps of a job with sequence words: some steps must come before others (socks before
  shoes, bread before jam, jam before the lid), other steps can swap (jam or butter first), a swapped must-come-first
  step spoils the job, and first, next, then, after that and last tell the order. DfE (2013) NC English Appendix 2
  Year 2 (time adverbials: first, then, next); Bauer and Mandler (1989) on children's memory for event sequences.
"""
from dsl import T, P

LL, RDM = "Learning to Learn", "Responsible Decision-Making"

# ---------------------------------------------------------------- Personal & Social, ages 6-7 (learning to ride a bike)
T("y95_learn_ride", P, RDM, "Learning to ride a bike: push, glide, balance, then pedal", "6-7",
  "Learn to ride a bike by learning to balance first: on a balance bike, or a bike with the pedals taken off, sit on the saddle with both feet flat on the ground, push with your feet, then lift both feet and glide; look ahead, not down at the front wheel, and make small turns of the handlebars to stay up; when you can glide, put the pedals on and pedal, starting with one pedal up so the first push is easy; learn which brake stops the bike and practise stopping before you ride faster; wear a helmet that fits, and ride somewhere safe away from roads and car parks, with a grown-up (balance, glide, push, pedal, brake; Bikeability Balance learn-to-ride guidance; DfE National Curriculum 2013 PE Key Stage 1: master basic movements and ride a bike).",
  ["Puts on a helmet that fits and picks a safe place to ride, away from roads",
   "Pushes with the feet and glides with both feet up to learn to balance",
   "Looks ahead, not down, and makes small steering moves to stay up",
   "Pedals once balancing is easy, and uses the brake to stop"],
  "At the park, let {{name}} push along on a balance bike or with the pedals off. Ask, 'Where are you looking?' See if they look ahead and lift both feet for a glide before they try pedalling.",
  [], [("y34_helmet", "h", "Wearing a helmet that fits comes before learning to ride a bike")])

# ---------------------------------------------------------------- Learning to Learn, ages 5-6 (ordering steps)
T("y95_steps_order", P, LL, "Putting steps in order: first, next, then, last", "5-6",
  "Put the steps of a job in an order that works, and tell the order with sequence words: first, next, then, after that, last. Some steps must come before others: socks go on before shoes, bread before the jam, the jam before the lid goes on the sandwich. Other steps can swap: jam or butter first both work. If a must-come-first step is swapped, the job goes wrong, so check each step: can this one happen before the one before it? Then say the steps in order (sequence, order, first, next, then, last, step; DfE National Curriculum 2013 English Appendix 2 Year 2 time adverbials; Bauer and Mandler 1989).",
  ["Puts picture steps of a job in an order that works",
   "Uses first, next, then and last to say the order of steps",
   "Says which steps must come before others and which steps can swap",
   "Spots a swapped step that spoils the job and fixes it"],
  "At breakfast, ask {{name}} to tell you how to make toast with jam, using 'first', 'next' and 'last'. Then muddle two steps, like jam before the toast is made, and ask what would go wrong.",
  [], [("ey_routines", "s", "Knowing what comes next in a daily routine helps put the steps of a job in order"),
       ("mt_mvXufozy2s", "s", "Having a go and asking for help when stuck supports putting the steps of a job in an order that works")])
