"""Wave 51 (5 Dec 2026): two new young topics, because the last six lessons were English 4-5, Personal & Social 4-5,
Science 15-17, Science 15-17, Maths 4-6 and English 4-5, so young Learning to Learn and young Science were due by
rotation. Every young Science and Learning to Learn topic the ranker still holds overlaps a built lesson (checked on
5 Dec 2026: Guessing then trying to find out ~ 'Wondering and asking why?'; Trying a different way ~ 'Persisting When
It's Hard'; Talking about what I did ~ 'Reflecting After Learning'; Saying it again ~ 'Learning songs and rhymes by
heart'; Planning a Task ~ 'Making a simple plan for play'; The Five Senses ~ 'Exploring with my five senses'; Balanced
Diet ~ 'Animal Nutrition'; The Digestive Journey ~ 'The Digestive System'; Naming Major Bones ~ 'Bones & Muscles').
Both fill a gap, checked against lesson titles, key ideas, kid text and labs on 5 Dec 2026:
- Seeds and bulbs (Science, Organisms & Life Processes 4-6): a bulb (onion, garlic, daffodil, tulip) is a short, flat
  stem with thick, fleshy leaves wrapped round a bud, and the fleshy leaves are a store of food; roots grow from the flat
  base and the shoot from the pointed tip, so it is planted tip up, about two to three times as deep as the bulb is tall
  (RHS); the stored food lets a bulb grow a shoot even in a dark cupboard, and lets daffodils flower early in spring;
  after flowering the green leaves make food that goes back into the bulb, so cutting them off early leaves a small bulb
  that may not flower next year (RHS: leave daffodil leaves at least six weeks); and a seed is a tiny plant with a small
  packed lunch, made by a flower, while a bulb is a whole small plant with a big store (a daffodil grown from seed takes
  about five years to flower; a bulb flowers the first spring). England's National Curriculum Year 2 plants: 'observe and
  describe how seeds and bulbs grow into mature plants'; Development Matters 2021: 'plant seeds and care for growing
  plants'. 'Growing from a seed' (4-5) is germination of a seed only; 'Plants need water and light' (3-4) and 'What
  Plants Need to Grow' (6-8) are water, light and warmth; 'Parts of a Plant' (5-6) is roots, stem, leaves, flowers.
  The word 'bulb' (for a plant) appears in no lesson.
- Talking myself through it (self-talk) (Learning to Learn 4-6): private speech used to guide your own actions (self-
  instruction): saying the next step quietly to yourself ('First the bread, next the jam') keeps a job on track;
  helpful self-talk names the step or a check ('Slow down, look at the picture'), while 'Hurry!' or 'I can't' does not
  say what to do; children talk to themselves most when a job is a bit tricky, not when it is easy (Berk 1992, inverted
  U); a whisper or an inside voice works as well as a loud one, and self-talk moves inside as children grow (Vygotsky
  1934; Winsler and Naglieri 2003); and talking to yourself is a thinking tool, not something silly (Lidstone, Meins
  and Fernyhough 2010: stopping children's inner speech made their planning on the Tower of London worse; Fernyhough
  and Fradley 2005). EEF Metacognition and Self-Regulation guidance (2021) asks teachers to model thinking aloud.
  'Say it out loud to remember it' (7-8) is the production effect for remembering words, not steering a task;
  'Following two-step instructions' (3-4) is listening to someone else's steps; 'Thinking Before Starting' (6-7) is
  waking up what you know before you begin; 'Vocabulary: resilience and self' (11+) defines self-talk only as a word."""
from dsl import T, U, C, M

OL, LL = "Organisms & Life Processes", "Learning to Learn"

# ---------------------------------------------------------------- Science, ages 4-6 (seeds and bulbs)
T("y51_bulbs", C, OL, "Seeds and bulbs", "4-6",
  "Know that some plants grow from a bulb (onion, garlic, daffodil, tulip): a short, flat stem with thick, fleshy leaves wrapped round a bud, where the fleshy leaves are a store of food; roots grow from the flat base and the shoot from the pointed tip, so a bulb is planted tip up, about two to three times as deep as it is tall; the stored food lets a bulb grow a shoot even in a dark cupboard and lets daffodils flower early in spring; after flowering the green leaves make food that goes back into the bulb, so cutting them off too soon leaves a small bulb that may not flower next year; and a seed is a tiny plant with a small store of food, made by a flower, while a bulb is a whole small plant with a big store (National Curriculum Year 2: how seeds and bulbs grow into mature plants)",
  ["Points to the food layers, the flat base and the pointed tip on a cut onion or bulb",
   "Plants a bulb with the pointed tip up and says that roots grow from the flat base",
   "Says that a bulb can grow a shoot in the dark because it has its own food",
   "Says why the leaves are left on after the flower dies, and sorts seeds from bulbs"],
  "Cut an onion in half with {{name}} and look at the rings: 'These are thick leaves full of food. Where will the roots grow? Where will the shoot come out?' Plant a bulb together, tip up.",
  [], [("ey_seeds_grow", "s", "Seeing a seed grow roots and a shoot comes before comparing it with a bulb, which grows them from a bigger store of food"),
       ("ey_plants_need", "s", "Knowing that plants need light and water comes before seeing that a bulb can start in the dark because it carries its own food")])

# ---------------------------------------------------------------- Learning to Learn, ages 4-6 (self-talk)
T("y51_self_talk", M, LL, "Talking myself through it (self-talk)", "4-6",
  "Use private speech to guide your own actions (self-instruction): say the next step quietly to yourself while you work ('First the bread, next the jam, last the lid') so the job stays on track; know that helpful self-talk names a step or a check ('Slow down, look at the picture'), while 'Hurry!' or 'I can't do it' does not say what to do next; notice that people talk to themselves most when a job is a bit tricky, not when it is easy (Berk 1992); know that a whisper or an inside voice works as well as a loud voice, and that self-talk moves inside your head as you grow (Vygotsky 1934; Winsler and Naglieri 2003); and know that talking to yourself is a thinking tool, not something silly (Lidstone, Meins and Fernyhough 2010: blocking children's inner speech made their planning worse)",
  ["Says the next step quietly to themselves while doing a job with several steps",
   "Chooses self-talk that names a step or a check over 'Hurry!' or 'I can't'",
   "Says that self-talk helps most when a job is a bit tricky",
   "Uses a whisper or an inside voice for self-talk when others need quiet"],
  "When {{name}} builds a model or gets dressed, do a job of your own beside them and talk yourself through it: 'First the socks... next the shoes... check: is the strap done up?' Then ask: 'What will you say to yourself for the next step?'",
  [], [("ey_two_steps", "s", "Holding someone else's steps in your head comes before saying your own steps to yourself"),
       ("ey_routines", "s", "Knowing what comes next in a routine is what self-talk says out loud: first this, next that"),
       ("ey_tricky", "s", "Noticing that a job is tricky is the moment self-talk helps most")])

# ---------------------------------------------------------------- foundation edges: v1 topics that build on them
U("y51_bulbs", "mt_6xsEXxKdUX", "s", "Seeing that a bulb's leaves refill its food store is a first look at leaves making food for the whole plant")
U("y51_self_talk", "mt_QR3vxbN1o4", "s", "Saying each step to yourself as you go is how a plan for a task gets carried out")
