"""Wave 79 (13 Dec 2026, ~11:53 AM run): one new young Science topic and one new Learning to Learn topic. The last
three lessons were Personal & Social 8-9, Maths 9-10 and English 14-16, so both of this run's lessons had to be aged
2-11 (two of every three), and Science, Learning to Learn and Personal & Social were next by
rotation, with ages 2-5 due. Every young v1 Science topic left in the ranker list overlaps a built lesson (Five
Senses 171, Body Parts & Senses 241, Simple food chains 509, Weather forecasting 1041, Light & Sound Vocabulary 571,
Classifying living things 684/740, Balanced Diet 596, Skeletons & Muscles 738), and there is no young v1 Learning to
Learn or Personal & Social topic left without a lesson, so both are ext topics in domains whose ext summaries exist
(Organisms & Life Processes 4, Learning to Learn 9). Checked against lesson titles, key ideas, kid text and labs on
13 Dec 2026:
- Whose footprints? Toes, claws, webs and hooves (Science 4-6): 'Reading Dinosaur Trackways' (7-9, flagtrack) reads
  fossil trackways for dinosaur type, hip height and walking or running; 'Animal Body Groups' (5) sorts animals by
  body covering and parts; 'Where animals live' (4) and 'Bird beaks' (5-6) are homes and beaks; 'Digital footprint'
  (1223) is online. No lesson teaches reading the footprints of living animals: count the toes, look for claw marks,
  webs and hooves, and see which way the toes point. The Wildlife Trusts ('Identify tracks'; 'Mammal mysteries'):
  dog and fox prints show four toes with claw marks; cat prints show four toes and no claw marks because cats pull
  their claws in when they walk; deer walk on tip-toes and leave two long pointed toe marks side by side (slots);
  rabbit tracks come in groups, with long back feet and small front feet. Woodland Trust ('Animal tracks in snow',
  2022): claw marks and number of toes are key; badger prints show five toes above a broad pad, often with claw
  marks; size is a clue but shape matters more. RSPB: most garden birds have three toes pointing forward and one back;
  ducks have webbed feet, with skin between the three front toes, for paddling. NC 2013 Year 1 'Animals, including
  humans': identify and name common animals and describe and compare their structure; EYFS Development Matters
  (2021): explore the natural world, describe what they see.
- Stuck? Take a break, then come back (incubation) (Learning to Learn 9-10): 'Persisting When It's Hard' (5-7) and
  'Trying a New Approach' (7) keep going or switch method; 'Moving breaks' (8-9) gets up when attention drifts while
  working, not when stuck on a problem; 'Sleep helps learning' (8-9) is sleep keeping memories; 'Catching your mind
  wandering while you read' (9-10) is reading. No lesson teaches incubation: when you have really tried and are
  stuck, a break and then coming back often brings a new idea. Sio and Ormerod (2009), Psychological Bulletin 135(1):
  94-120, a meta-analysis of 117 studies: a reliable positive incubation effect, larger after a longer first try, and
  larger when the break is an easy, low-demand task than when it is rest or another hard task. Smith and Blankenship
  (1991), American Journal of Psychology 104(1): 61-87: a misleading first idea causes fixation, and a break helps
  most when that wrong idea has had time to fade. Wagner, Gais, Haider, Verleger and Born (2004), Nature 427:
  352-355: after a night's sleep 13 of 22 people (59%) found a hidden shortcut in a number task, against 5 of 22
  (23%) after the same time awake, and sleep did not help people who had not practised the task first."""
from dsl import T, U, C, M

OL = "Organisms & Life Processes"
LL = "Learning to Learn"

# ---------------------------------------------------------------- Science, ages 4-6 (reading animal footprints)
T("y79_tracks", C, OL, "Whose footprints? Toes, claws, webs and hooves", "4-6",
  "Read animal footprints (tracks) in mud, sand or snow by looking closely: count the toes (people, badgers and hedgehogs show 5, dogs, foxes and cats show 4, most garden birds show 3 thin toes in front and 1 behind); look for claw marks (dogs, foxes and badgers leave claw marks, cats do not, because cats pull their claws in when they walk); look at the shape (a duck's webbed foot has skin between its toes for paddling, a deer walks on two hard toes, its hooves, and leaves two long pointed marks side by side, a rabbit hops and leaves groups of two long back feet and two small front feet); bigger prints of the same shape were usually made by a bigger animal; the toes point the way the animal was going; and feet fit the way an animal lives: webs push water, long claws dig, hooves run on hard ground (The Wildlife Trusts, 'Identify tracks'; Woodland Trust 2022; RSPB; NC 2013 Year 1, describe and compare the structure of common animals).",
  ["Counts the toes in a footprint and uses the number to say who could have made it",
   "Says that dog and fox prints show claw marks and cat prints do not, because cats pull their claws in",
   "Matches a webbed print to a duck, a print with two pointed marks to a deer and a thin three-toed print to a bird",
   "Says which way an animal went by looking at which way its toes point"],
  "After rain or snow, go on a footprint hunt with {{name}} in a park or garden. At each print, ask: 'How many toes? Can you see claw marks? Which way were they going?' Then press your own hand and a fork into wet sand and compare the marks.",
  [], [("ey_animal_homes", "h", "Knowing which animals live near us comes before working out which of them walked past from the footprints they left"),
       ("ey_noticing_changes", "s", "Looking closely and noticing small details comes before spotting toes, claw marks and webs in a muddy footprint")])

# ---------------------------------------------------------------- Learning to Learn, ages 9-10 (incubation)
T("y79_incubate", M, LL, "Stuck? Take a break, then come back (incubation)", "9-10",
  "Use incubation when you are stuck on a problem: first really try (read it, try a few ways and note where you got stuck), because a break only helps when there is something to come back to; when you are stuck, it is often because a wrong first idea keeps popping back (fixation), and a break lets that wrong idea fade; an easy break, such as a walk, tidying or a snack, helps more than another hard puzzle or just sitting still (Sio and Ormerod 2009, Psychological Bulletin 135(1), a meta-analysis of 117 studies); sleeping on it can help too (Wagner et al. 2004, Nature 427: 13 of 22 people found a hidden shortcut after a night's sleep, against 5 of 22 who stayed awake, and sleep did not help people who had not practised first); then come back at a set time and try again; a break with no real try first, or a break you never come back from, is dodging, not incubation.",
  ["Tries a problem properly and writes down where they are stuck before taking a break",
   "Chooses an easy break (a walk, tidying, a snack) rather than another hard task",
   "Says that a break helps because a wrong idea that keeps coming back has time to fade",
   "Tells a real incubation break (try first, then come back at a set time) from dodging the work"],
  "Next time {{name}} is stuck on homework after a real try, ask them to write one line saying where they are stuck, then take a ten-minute easy break together (a walk round the block, a snack, tidying up) and set a time to come back. Ask afterwards: 'Did anything look different when you came back?'",
  [], [("mt_S4G6GLKr1-", "h", "Keeping going when a task is hard comes before knowing when a short break, and then coming back, will help more than staring at it"),
       ("y44_move_break", "s", "Getting up and moving when attention drifts comes before using an easy break on purpose when a problem has you stuck"),
       ("y11_sleep_learn", "s", "Knowing that sleep helps learning comes before knowing that sleeping on a problem can help find a new way to solve it")])

# ---------------------------------------------------------------- foundation edge: the v1 topic that builds on it
U("y79_tracks", "mt_Wpvuz3mvBq", "s", "Reading living animals' footprints by their toes and claws comes before reading fossil dinosaur trackways for the kind and size of dinosaur")
