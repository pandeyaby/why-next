"""Wave 41 (2 Dec 2026): one new young Personal & Social topic, because the last six lessons were Maths 16-18, English
4-5, Maths 7-8, Science 6-7 and Learning to Learn 7-8 (with Science 5-6 before them), so young Personal & Social was due
(last built 1 Dec, 'Looking after a pet'), and the ranker holds no Personal & Social topic for ages 2-11 without a
lesson. It fills a gap, checked against lesson titles, key ideas, kid text and labs on 2 Dec 2026:
- Being seen near roads: bright by day, reflective at night (Personal & Social, Responsible Decision-Making 6-7): how a
  walker helps drivers to see them. The Highway Code (GOV.UK, Rule 3): 'Help other road users to see you. Wear or carry
  something light-coloured, bright or fluorescent in poor daylight conditions. When it is dark, use reflective
  materials (eg armbands, sashes, waistcoats, jackets, footwear), which can be seen by drivers using headlights up to
  three times as far away as non-reflective materials'; Rule 5: 'fluorescent clothes in daylight and reflective
  clothes in the dark'. Fluorescent colours look extra bright in daylight because they turn invisible ultraviolet light
  from the sun into colour we can see, so they do little at night; reflective strips send headlight light straight
  back towards the car, where the driver sits. Seeing a car's headlights does not mean the driver can see you. 'Crossing
  the road: stop, look, listen' (6-7) is the Green Cross Code and mentions only that parked cars hide you; 'Wearing a
  helmet that fits' (6-7) is helmets; 'Light, dark and shadows' (Science) is why we need light to see; 'Rules that
  keep us safe' (3-4) is holding hands by the road. No lesson teaches being seen in poor light or the dark."""
from dsl import T, P

RDM = "Responsible Decision-Making"

# ---------------------------------------------------------------- Personal & Social, ages 6-7 (being seen near roads)
T("y41_be_seen", P, RDM, "Being seen near roads: bright by day, reflective at night", "6-7",
  "Help drivers to see you when you walk near roads in poor light or in the dark (UK Highway Code, Rule 3): dark clothes are hard for a driver to see at dusk and at night; light, bright or fluorescent colours (such as yellow or orange) stand out in the daytime and on dull days, because fluorescent colours glow in sunlight; when it is dark, reflective strips, armbands, sashes or a reflective vest work best, because they bounce the car's headlight light straight back to the driver, so a driver can see them up to three times as far away as clothes without reflectors; a fluorescent colour on its own does not glow at night; a small torch or a light helps too; and seeing a car's bright lights does not mean the driver can see you, so you still stop, look and listen with a grown-up",
  ["Says that dark clothes are hard for drivers to see at night",
   "Chooses fluorescent colours for the daytime and reflective strips for the dark",
   "Explains that a reflector sends the car's light back to the driver",
   "Says that seeing a car's lights does not mean the driver can see you"],
  "On a dark walk, shine a torch from beside your eyes at a coat or bag with a reflective strip, then at a dark sleeve. Ask {{name}}: 'Which one could a driver see? Why does the strip shine back at us?'",
  [], [("y13_road", "h", "Being seen near roads builds on crossing with the Green Cross Code, adding what to wear so drivers can see you"),
       ("ey_safety_rules", "s", "Wearing something bright or reflective is one more rule that keeps us safe near roads"),
       ("ey_light_shadow", "s", "Knowing we need light to see things comes before knowing why a reflector helps a driver see you")])
