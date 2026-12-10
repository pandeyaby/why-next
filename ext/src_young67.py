"""Wave 67 (10 Dec 2026): one new young Science topic aged 6-7, because the last six lessons were Personal & Social 6-7,
Maths 8-9, Science 4-6, English 3-4, Personal & Social 13-14 and Learning to Learn 9-10, so Maths, Science and English
were next by rotation with ages 5-7 due. Every unbuilt v1 Maths, Science and English topic aged 5-7 overlaps a built
lesson (for example 'Minibeasts in the food chain' ~ 'Simple Food Chains'), and v1 has Maths and English cluster
summaries for every domain at ages 5-7, so the new topic is Science in The Human Body at age 6 (v1 summaries at 5 and 7
only). Checked against lesson titles, key ideas, kid text and labs on 10 Dec 2026:
- Milk teeth and adult teeth: why a wobbly tooth falls out (Science 6-7): a child has 20 milk (primary) teeth, all
  through by about age 3; from about age 6 they start to fall out, usually the bottom front teeth first, and the last
  go at about 10 to 12; an adult (permanent) tooth grows in the jaw under each milk tooth, and as it moves up the milk
  tooth's root melts away (root resorption), so the milk tooth gets wobbly and falls out with almost no root, and the
  adult tooth comes through in the gap; the first adult back teeth (six-year molars) come through behind the last
  milk teeth at about age 6 without any milk tooth falling out; an adult has up to 32 teeth and they never grow back
  (NHS 'Taking care of children's teeth'; American Dental Association MouthHealthy eruption and shedding charts;
  NC Year 2 animals including humans: offspring grow into adults).
  'Types of teeth' (8-9) teaches incisors, canines, premolars and molars and their jobs and counts the quarters of the
  mouth; 'Brushing my teeth' (4-5) and 'Hygiene: washing away germs' (6-7) teach cleaning; 'Visiting the doctor or
  dentist' (4-5) teaches check-ups; 'Animal life stages' (6-7) is baby to adult in animals. No lesson teaches why milk
  teeth wobble, what pushes them out, which go first, or that the six-year molars replace nothing."""
from dsl import T, C

HB = "The Human Body"

# ---------------------------------------------------------------- Science, ages 6-7 (milk teeth and adult teeth)
T("y67_milk_teeth", C, HB, "Milk teeth and adult teeth: why a wobbly tooth falls out", "6-7",
  "Know that children grow a first set of 20 milk teeth (primary teeth), all through by about age 3, and that from about age 6 they fall out one by one, usually the two bottom front teeth first, with the last ones going at about 10 to 12; an adult tooth (permanent tooth) grows inside the jaw under each milk tooth, and as it moves up, the milk tooth's root melts away, so the milk tooth gets wobbly and falls out with almost no root left, and the bigger adult tooth comes through in the gap; the first big adult back teeth (the six-year molars) come through behind the last milk teeth at about age 6 without any milk tooth falling out, so they are easy to miss and must be brushed from day one; an adult has up to 32 teeth (20 milk teeth are replaced, 12 back teeth are new), and adult teeth never grow back if they are lost (NHS 'Taking care of children's teeth'; American Dental Association eruption and shedding charts; NC Year 2 animals including humans).",
  ["Says that a new adult tooth grows under a milk tooth and pushes it out, and that the milk tooth's root melts away so it gets wobbly",
   "Says that the bottom front teeth are usually the first to fall out, at about age 6",
   "Knows that the six-year molars come through at the back without a milk tooth falling out",
   "Says that children have 20 milk teeth, adults up to 32, and adult teeth do not grow back"],
  "When {{name}} has a wobbly tooth, look in a mirror together: 'What is pushing it out? Can you find any big new teeth at the very back, behind your last baby teeth?'",
  [], [("y14_teeth", "s", "Brushing every tooth comes before learning which teeth are new adult teeth that must last for life"),
       ("ey_my_body", "s", "Naming the mouth and teeth comes before learning how teeth grow and change"),
       ("mt_SdIWVjzopp", "s", "Knowing that bones inside the body grow as a child grows comes before learning that the growing jaw swaps small milk teeth for bigger adult teeth")])
