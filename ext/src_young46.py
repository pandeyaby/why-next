"""Wave 46 (4 Dec 2026): one new young English topic and one new young Personal & Social topic, because the last six
lessons were Maths 13-15, Personal & Social 4-5, Science 14-16, Learning to Learn 8-9, Maths 4-5 and Science 5-6, so young English and young Personal & Social were due by rotation,
and the ranker holds no English or Personal & Social topic for ages 2-11 without a lesson. Both fill a gap, checked
against lesson titles, key ideas, kid text and labs on 4 Dec 2026:
- Speech bubbles and thought bubbles (English, Reading Comprehension 4-5): in picture books and comics a speech bubble
  (a smooth balloon with a pointed tail) holds the words a character says out loud, and its tail points to the speaker,
  not to the listener; a thought bubble (a cloud joined to the character by a trail of little circles) holds what the
  character is thinking, which the other characters cannot hear; bubbles are read in order, top to bottom and left to
  right on an English page; and what a character thinks can differ from what they say. Wellman, Hollander and Schult
  (1996, Child Development 67) showed that children of 3 to 4 can learn that a thought bubble shows a character's
  thought; CCSS RL.1.6 (who is telling the story) and RL.K.7 (illustrations and the story); English National
  Curriculum Year 1 reading: 'making inferences on the basis of what is being said and done'. 'Punctuating Direct
  Speech' (7-10) is inverted commas; 'Pictures and Text Working Together' (5-9) is pictures matching words;
  'Narrative perspective and unreliable narrators' (teen) uses thought bubbles for point of view; 'Listening and
  Responding' only uses a speech bubble as a turn-taking display. No lesson teaches reading speech and thought bubbles.
- Fireworks and sparklers: stand back and stay safe (Personal & Social, Responsible Decision-Making 6-7): only grown-ups
  light, set up and clear away fireworks; children watch from a safe distance, behind the rope at a public display;
  never go back to a firework once it has been lit, even if it did not go off, because it can still explode; do not
  pick up fireworks found on the ground; sparklers are not toys and are never given to children under five; with a
  grown-up, wear gloves, hold the sparkler at arm's length, light one at a time, stand still and never wave it near
  anyone; a sparkler burns about 20 times hotter than boiling water and stays hot after it stops sparkling, so it goes
  hot end down into a bucket of cold water; keep pets indoors; and a burn goes under cool running water while you tell a
  grown-up (RoSPA 'Firework safety tips' and the Firework Code; Merseyside and Buckinghamshire Fire and Rescue
  sparkler advice; NHS 'Burns and scalds'). 'Fire safety: get out and stay out' (4-5) is a house fire; 'Helping safely
  in the kitchen' (6-7) is hot pans and knives; 'Rules that keep us safe' (3-4) says hot things burn. No lesson teaches
  firework or sparkler safety."""
from dsl import T, U, C, R

RC, RDM = "Reading Comprehension", "Responsible Decision-Making"

# ---------------------------------------------------------------- English, ages 4-5 (speech and thought bubbles)
T("y46_bubbles", R, RC, "Speech bubbles and thought bubbles", "4-5",
  "Read the bubbles in picture books and comics: a speech bubble, a smooth balloon with a pointed tail, holds the words a character says out loud, so the others can hear them; the tail points to the character who is speaking, not to the one who is listening; a thought bubble, a fluffy cloud joined to the character by little circles, holds what the character is thinking, and the other characters cannot hear it; read the bubbles in order, from the top of the page down and from left to right; and a character can think one thing and say another, so the thought bubble can tell you how they really feel",
  ["Says who is speaking by following the tail of a speech bubble",
   "Tells a speech bubble from a thought bubble and says which one the others can hear",
   "Reads the bubbles on a page in order, top to bottom and left to right",
   "Uses a thought bubble to say how a character really feels when it differs from what they say"],
  "In a picture book or comic, point to a bubble and ask {{name}}: 'Who is saying this? How do you know?' Then find a cloud-shaped bubble and ask: 'Can the other characters hear this one?'",
  [], [("y11_shared_book", "s", "Talking about the pictures in a shared book comes before reading the bubbles in them"),
       ("y11_talk_story", "s", "Saying who was in a story and what happened comes before saying which character spoke each line")])

# ---------------------------------------------------------------- Personal & Social, ages 6-7 (fireworks and sparklers)
T("y46_fireworks", C, RDM, "Fireworks and sparklers: stand back and stay safe", "6-7",
  "Stay safe around fireworks and sparklers at celebrations such as Diwali, New Year and Bonfire Night: only grown-ups light, set up and clear away fireworks; children watch from a safe distance, behind the rope at a public display; never go back to a firework once it has been lit, even if it did not go off, because it can still explode; do not pick up a firework found on the ground; sparklers are not toys and are never for children under five; with a grown-up, wear gloves, hold the sparkler out at arm's length, light one at a time, stand still and never wave it near anyone; a sparkler burns about 20 times hotter than boiling water and stays hot after the sparks stop, so it goes hot end down into a bucket of cold water; keep pets indoors; and if you get burnt, put it under cool running water and tell a grown-up",
  ["Says that only grown-ups light fireworks and that children watch from behind the rope",
   "Says never to go back to a lit firework, even one that did not go off",
   "Shows how to hold a sparkler: gloves on, arm out straight, one at a time, standing still",
   "Says that a used sparkler is still hot and goes into a bucket of water"],
  "Before a fireworks night, ask {{name}}: 'Where will you stand? Who lights the fireworks? What do we do with a sparkler when the sparks stop?'",
  [], [("ey_safety_rules", "h", "Fireworks rules build on knowing that hot things burn and that safety rules keep us safe"),
       ("y11_fire", "s", "Knowing how to get out of a house fire comes before learning to stay back from fireworks and sparklers"),
       ("ey_tell_grownup", "s", "Telling a trusted grown-up straight away is what to do after a burn or when a firework goes wrong"),
       ("mt_q3vRl4dddK", "s", "Everyday safety rules and trusted adults come before the special rules for fireworks and sparklers")])

# ---------------------------------------------------------------- foundation edges: v1 topics that build on the new English topic
U("y46_bubbles", "mt_OlhMP7ShFT", "s", "Saying how pictures and words work together builds on reading who says what in speech and thought bubbles")
U("y46_bubbles", "mt_-mw3JeIjhU", "s", "Inverted commas do in writing what a speech bubble does in a picture: they hold the exact words someone says")
