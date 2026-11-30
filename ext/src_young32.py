"""Wave 32 (30 Nov 2026): two new young topics, because Personal & Social was the most overdue subject (the last six
runs built Maths, Science, English and Learning to Learn) and ages 2-4 Science is the thinnest young Science cell, while
every young v1 English, Learning to Learn and Personal & Social topic without a lesson already overlaps an existing
lesson (checked again this run: checklist, feedback, attention and conversation ideas overlap 'Remembering what comes
next', 'Making a simple plan for play', 'Responding to Writing Feedback', 'Paying attention to one thing' and
'Listening and Responding'). Each fills a gap, checked against lesson titles, key ideas, kid text and labs on 30 Nov 2026:
- Blowing bubbles (Science, Matter & Materials 3-4): 'Air is all around us' (4-5) only says a bubble has air inside;
  'Mixing things together' (3-4) is stirring and dissolving; 'Floating and sinking' is boats. No lesson teaches what a
  bubble needs: soapy water (plain water will not hold a bubble), a gentle, steady blow (a hard puff breaks the soapy
  skin or makes lots of tiny bubbles), that a bubble from any wand, square or star, comes out round, and that a bubble
  pops when it touches something dry but sits on a hand wet with bubble mixture. DfE Development Matters (2021),
  Understanding the World 3-4 ('explore how things work', 'talk about the differences between materials and changes
  they notice'); Isenberg and Boys, The Science of Soap Films and Soap Bubbles (1992); C. V. Boys, Soap-Bubbles and the
  Forces Which Mould Them (1890).
- Helping safely in the kitchen (Personal & Social, Responsible Decision-Making 6-7): 'Rules that keep us safe' (3-4)
  says keep away from cookers and kettles; 'Hot, warm and cold' (3-4) says hot things can burn even when they do not
  look hot; 'Fire safety' is getting out. No lesson teaches how a young child can help in a kitchen safely: kid jobs
  (washing fruit, stirring a cold mix, tearing lettuce, spreading with a blunt knife) and grown-up jobs (the oven, the
  hob, the kettle, sharp knives); pan handles turned in, away from the edge; scissors carried closed, points down, and
  passed handles first; a hot drink still burns when the steam has gone; and broken glass: stay back and tell a grown-up.
  PSHE Association Programme of Study (2020) KS1 Health and Wellbeing, Keeping safe ('how to keep safe at home');
  DfE (2019) Health Education, Basic first aid and Health and prevention; RoSPA and Child Accident Prevention Trust
  (CAPT) burns and scalds advice; NHS Burns and scalds."""

from dsl import T, U, P, C

MM = "Matter & Materials"
RDM = "Responsible Decision-Making"

# ---------------------------------------------------------------- Science, ages 3-4 (bubbles)
T("y32_bubbles", P, MM, "Blowing bubbles", "3-4",
  "Find out what a bubble needs and what it does: a bubble is a thin, stretchy skin of soapy water with air inside; plain water will not hold a bubble, so it needs soap; blow gently and slowly, because a hard puff breaks the skin or makes lots of tiny bubbles; a bubble comes out round from any wand, even a square or a star; and a bubble pops when it touches something dry, but it can sit on a hand that is wet with bubble mixture",
  ["Says a bubble needs soapy water and has air inside",
   "Blows gently to make a big bubble, and says that a hard puff pops it",
   "Predicts that a square wand still makes a round bubble",
   "Wets a hand with bubble mixture to catch a bubble without popping it"],
  "Blow bubbles with {{name}} and try a bent paper-clip wand in a square shape. Ask: 'What shape will the bubble be?' Then try catching one with a dry finger and with a soapy wet hand.",
  [], [("ey_sand_water", "s", "Pouring and exploring water comes before making a soapy skin of water"),
       ("ey_mixing", "s", "Mixing soap into water is the change that lets a bubble form")])

# ---------------------------------------------------------------- Personal & Social Development, ages 6-7 (kitchen safety)
T("y32_kitchen", P, RDM, "Helping safely in the kitchen", "6-7",
  "Help in the kitchen in safe ways: do kid jobs such as washing fruit, stirring a cold mix, tearing lettuce and spreading with a blunt knife, and leave the oven, the hob, the kettle and sharp knives to a grown-up; know that a hot drink can still burn after the steam has gone; turn pan handles in, away from the edge, so nobody knocks them; carry scissors closed with the points down and pass them handles first; and if a glass breaks, stay back and tell a grown-up instead of picking it up",
  ["Sorts kitchen jobs into kid jobs and grown-up jobs and says why",
   "Turns a pan handle in, away from the edge, and says why",
   "Carries scissors closed, points down, and passes them handles first",
   "Stays back from broken glass and tells a grown-up"],
  "Next time you cook, give {{name}} a kid job (washing the fruit or stirring a cold mix) and ask them to point to the grown-up jobs. Can {{name}} tell you which way the pan handle should point?",
  [], [("ey_safety_rules", "s", "Knowing to keep away from hot things comes before helping safely near them"),
       ("ey_tell_grownup", "s", "Telling a grown-up is what to do when glass breaks or something feels unsafe"),
       ("mt_q3vRl4dddK", "s", "Everyday safety awareness at home comes before the hot and sharp dangers of a kitchen")])

# ---------------------------------------------------------------- foundation edge: a v1 topic that builds on it
U("y32_bubbles", "mt_auVZZEuXjs", "s", "Describing what materials do builds on finding out that soapy water stretches into a bubble and plain water does not")
