"""Wave 110 (31 Dec 2026): one new topic, Science (ages 5-7): a shadow is the outline of a thing as seen from the light,
so different things can make the same shadow, and one shadow is one clue about what made it.
Checked against lesson titles, key ideas, kid text and labs on 31 Dec 2026:
- One shadow can fool you (Science 5-7): 'Light, dark and shadows' (343, flagshadow, 3-4) says a shadow appears when a
  thing blocks light; 'How Shadows Form' (7-8, skipped as an overlap) is about blocking and shadow size; the Sun lessons
  (flagspin, flagsunpath, flagsky, flagmidsun, flagmoonorbit) are about how the Sun and Earth move, and why shadows move
  and change length. 'Looking from above: bird's-eye view' (1096, flagbirdseye, 4-5) is the nearest: it goes from a thing
  to its view from above. '3-D shapes' (468) names solids. None goes from a shadow back to the thing that made it, or asks
  how many shadows a child needs before being sure.
  North Star pillars 1 and 2: outline as a reusable model, and testing a claim that fits the evidence but is not proved.
  DfE 2013 National Curriculum Science, Year 3 Light: recognise that shadows are formed when the light from a light
  source is blocked by an opaque object. NGSS 1-PS4-3: objects made of different materials in the path of a beam of light.
  DfE 2013 National Curriculum Mathematics, Year 2 Geometry: identify 2-D shapes on the surface of 3-D shapes.
"""
from dsl import T, C

T("y110_shadow_clue", C, "Waves, Light & Sound", "One shadow can fool you", "5-7",
  "A shadow is the dark shape left where a thing blocks the light. On a sheet that faces the light, the shadow has the same outline as the thing has when seen from the light's side. That is why turning a thing can change its shadow, and why different things can make the same shadow: a can seen end-on, a ball and a party hat seen from below or above all make a circle. One shadow is a true clue but not enough to name the thing. Turning the thing gives more shadows and more clues (light source, opaque, block, shadow, outline, evidence; DfE 2013 National Curriculum Science Year 3, Light: shadows are formed when the light from a light source is blocked by an opaque object; NGSS 1-PS4-3).",
  ["Predicts how a thing's shadow will change when the thing is turned",
   "Names two different things that can make the same shadow",
   "Says that one shadow is not enough to be sure what made it",
   "Turns a hidden thing to collect more shadow clues before deciding"],
  "In a dark room, shine a torch from far away at a tin can so that its shadow falls on a wall. Hold the can end-on, then ask {{name}}: 'If you only saw this shadow, what could it be?' Ask what to do to find out more.",
  [], [("ey_light_shadow", "h", "Knowing that a shadow appears where something blocks the light comes before using the shape of a shadow as a clue"),
       ("mt_Qcp2d_kuta", "s", "Knowing cans, balls, cones and boxes helps when working out which one could make a shadow")])
