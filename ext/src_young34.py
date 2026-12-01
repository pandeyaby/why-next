"""Wave 34 (1 Dec 2026): one new young Personal & Social topic, because Personal & Social and Learning to Learn are
the thinnest subjects (112 and 66 lessons against 224 English, 380 Maths and 376 Science), the last four lessons were
Maths and Science, and every young v1 Personal & Social topic without a lesson already overlaps an existing lesson
(checked again this run: I/me pronoun talk is skipped as an overlap of 'Pronouns for clarity'; tasting new food is in
'Having a go at something new'; goals are in 'Personal Goal-Setting'). It fills a gap, checked against lesson titles,
key ideas, kid text and labs on 1 Dec 2026:
- Wearing a helmet that fits (Personal & Social, Responsible Decision-Making 6-7): no lesson teaches helmets. 'Vocabulary:
  making decisions and keeping safe' (5-8) only sorts 'wear a helmet on my bike' as a safe choice; 'What happens when
  things collide' (Science) explains why helmet foam squashes; 'Buckling up in the car' (3-4) is car seats; 'Crossing
  the road' (6-7) is roads. No lesson teaches how a helmet must fit to protect, the eyes-ears-mouth check, replacing a
  helmet after a crash, or taking it off before climbing. NHTSA 'Easy Steps to Properly Fit a Bicycle Helmet' (two
  fingers above the eyebrows, a V under each ear, no more than one or two fingers under the chin strap, open wide and
  the helmet pulls down); CPSC 'Which helmet for which activity?' and bike helmet guidance (replace after a crash; take
  bike helmets off on play equipment and when climbing trees); Olivier and Creighton (2017), Int J Epidemiol 46(1),
  meta-analysis: helmets cut head injury by about half; PSHE Association Programme of Study (2020) KS1 Health and
  Wellbeing, Keeping safe; DfE (2019) Health Education, Health and prevention. Ages 6-7, not 5-6, because the age-5
  Responsible Decision-Making cluster belongs to v1."""

from dsl import T, P

RDM = "Responsible Decision-Making"

# ---------------------------------------------------------------- Personal & Social Development, ages 6-7 (helmets)
T("y34_helmet", P, RDM, "Wearing a helmet that fits", "6-7",
  "Wear a helmet every time you ride a bike or scooter, even for a short ride, and check that it fits, because a loose helmet slides off when you fall: it sits level and low, about two fingers above your eyebrows, not pushed back; the side straps make a V just under each ear; the chin strap is clicked and snug, with only one or two fingers under it, so when you open your mouth wide the helmet pulls down; a helmet that has hit the ground hard in a crash gets replaced, even with no crack, because the foam inside only squashes once; and take it off before you climb or play on a climbing frame, because the strap can catch",
  ["Puts a helmet on level, two fingers above the eyebrows, and spots one pushed back",
   "Checks the V under each ear and the chin strap: one or two fingers under it, and the helmet pulls down when the mouth opens wide",
   "Says that a helmet that has been in a crash is replaced, even if it looks fine",
   "Takes the helmet off before climbing or playing on a climbing frame"],
  "Next time {{name}} gets a bike or scooter out, do the helmet check together: two fingers above the eyebrows, a V under each ear, then open wide and say 'Aaah'. Does the helmet pull down? Then {{name}} is ready to ride.",
  [], [("y30_car_seat", "s", "Checking that car seat straps are flat and snug comes before checking that helmet straps fit"),
       ("ey_safety_rules", "s", "Wearing a helmet that fits is one more rule that keeps us safe"),
       ("mt_q3vRl4dddK", "s", "Everyday safety awareness on roads and outdoors comes before checking that a helmet fits")])
