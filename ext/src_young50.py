"""Wave 50 (5 Dec 2026): two new young topics, because the last six lessons were Learning to Learn 9-10, Science 8-11,
English 4-5, Personal & Social 4-5, Science 15-17 and Maths 15-17, so young Maths and young English (or Learning to
Learn) were due by rotation. The ranker holds no English topic for ages 2-11 without a lesson, and every young Maths
topic it still holds overlaps a lesson (checked on 5 Dec 2026: Positional Language ~ 'Prepositions' (flagprep);
Position, direction, and movement ~ 'Turns and Directions'; Multiplicative Comparison ~ 'Times as many'; Degrees and
turns ~ 'Types of angles'; conservation of number ~ 'Which has more?'; counting back from 10 ~ 'Saying number names in
order' and 'Zero means none'; odd and even ~ 'Odd and even numbers'). Both fill a gap, checked against lesson titles,
key ideas, kid text and labs on 5 Dec 2026:
- Left and right (Mathematics, Geometry 4-6): know which hand is your left (hold both hands out, palms down, thumbs
  out: the left hand makes an L you can read) and which is your right; put things to the left or right of an object;
  know that left and right go with the person, not the page, so when someone faces you their left hand is on your right
  side; and that a car driving towards you that turns right goes to your left. No lesson teaches left and right:
  'Prepositions' (English 5-7) is on, under, in, next to and to, from; 'Turns and Directions' (5-6) is quarter and half
  turns, clockwise and anticlockwise; 'Finding the way: landmarks on a route' (4-5) is landmarks in order; 'Looking from
  above' (4-5) is top views. The word 'left' appears in none of them. Development: children name their own left and
  right reliably by about 6, and another person's (facing them) only later, about 7 to 8 (Piaget 1928, Judgment and
  Reasoning in the Child; Benton 1959, Right-Left Discrimination and Finger Localization; Rigal 1994, Right-left
  orientation: development of correct use of right and left terms, Perceptual and Motor Skills 79). England's National
  Curriculum Year 2 position and direction asks for 'mathematical vocabulary to describe position, direction and
  movement'; NCETM and White Rose Year 1 teach left and right in 'position and direction'; CCSS K.G.A.1 asks for
  position words (beside, in front of, behind).
- Hearing the middle sound: cat, cot, cut (English, Phonics & Word Reading 4-5): phoneme isolation of the medial vowel
  in spoken CVC words (CCSS RF.K.2d 'isolate and pronounce the initial, medial vowel, and final sounds (phonemes) in
  three-phoneme (CVC) words'; Letters and Sounds Phase 1 Aspect 7 into Phase 2), the middle sound being the vowel you can
  stretch (caaat), that changing only the middle sound makes a new word (pin, pan, pen), that it is the middle sound,
  not the middle letter (duck is d-u-ck, boat is b-oa-t), and that short /e/ and /i/ are easily mixed up (pen and pin).
  'Hearing the last sound in a word' (4-5) is the final sound only and names the middle vowel only as a wrong answer;
  'Same first sound (alliteration)' (3-4) is the first sound; 'Segmenting Words into Sounds' (4-7) splits a word into
  every sound in boxes for spelling and never asks for the middle sound on its own; 'Onsets & Rimes' keeps the rime and
  swaps the onset. The medial vowel is the hardest of the three to isolate (Stahl and Murray 1994, Journal of
  Educational Psychology 86(2); Treiman 1985, onset and rime)."""
from dsl import T, U, C, P

GE, PWR = "Geometry", "Phonics & Word Reading"

# ---------------------------------------------------------------- Mathematics, ages 4-6 (left and right)
T("y50_left_right", C, GE, "Left and right", "4-6",
  "Know which hand is your left and which is your right (hold both hands out, palms down, thumbs out: the left hand makes an L you can read, the right hand a back-to-front L); use left and right to say where something is (the ball is on the left of the teddy) and to follow and give simple directions (step to the right, turn left at the tree); and know that left and right belong to the person, not the page: when someone faces you, their left hand is on your right side, and a car driving towards you that turns right moves to your left (Benton 1959; Rigal 1994: own left and right are secure by about 6, another person's later)",
  ["Shows their left hand and right hand when asked, using the L trick to check",
   "Puts a toy on the left or the right of another toy when asked",
   "Says that a person facing them has their left hand on the other side",
   "Follows 'turn left' and 'turn right' on a simple route or map"],
  "Play 'Simon says' with {{name}}: 'Simon says touch your left ear, wave your right hand.' Then stand facing each other and ask: 'Which side is my left hand on?'",
  [], [("y36_route", "s", "Following a route by its landmarks comes before saying which way to turn at each one"),
       ("y17_above", "s", "Seeing a map from above is where 'turn left' and 'turn right' are planned"),
       ("ey_my_body", "s", "Naming parts of the body comes before naming the left and right ones")])

# ---------------------------------------------------------------- English, ages 4-5 (Reception phonics)
T("y50_middle_sound", P, PWR, "Hearing the middle sound: cat, cot, cut", "4-5",
  "Say a spoken CVC word slowly and pick out the sound in the middle (phoneme isolation of the medial vowel): c-a-t has /a/ in the middle, p-i-g has /i/; know the middle sound is the one you can stretch (caaat); hear that changing only the middle sound makes a new word (pin, pan, pen; cat, cot, cut), so map and mop start and end the same but are different words; know it is the middle sound, not the middle letter (duck is d-u-ck, so /u/ is in the middle; boat is b-oa-t, with /oa/ in the middle); and listen carefully to short /e/ and /i/, which are easy to mix up (pen and pin, peg and pig)",
  ["Says the middle sound of a spoken CVC word, such as /i/ in pig",
   "Says the new word when the middle sound is changed, such as pin to pan",
   "Sorts pictures by their middle sound when the first and last sounds match (map, mop)",
   "Tells /e/ from /i/ in pairs such as pen and pin"],
  "Say a word like 'mop' slowly with {{name}}, stretching the middle: m-ooo-p. Ask: 'What is the sound in the middle? If we change it to /a/, what word do we get?'",
  [], [("y42_last_sound", "h", "Hearing the middle sound comes after hearing the first and last sounds, because the middle vowel is the hardest to pick out"),
       ("y11_oral_blend", "s", "Blending spoken sounds shows that a word is made of separate sounds, so one in the middle can be heard and changed")])

# ---------------------------------------------------------------- foundation edges: v1 topics that build on them
U("y50_left_right", "mt_Y9XKzLrUAZ", "s", "Turning clockwise or anticlockwise, and left or right, needs a child to know which way is left and which is right")
U("y50_middle_sound", "mt_BhYJZUsErp", "s", "Hearing the middle vowel on its own is the last step before splitting a whole word into all of its sounds")
