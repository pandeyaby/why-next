"""Wave 61 (8 Dec 2026): one new Learning to Learn topic aged 9-10, because the last six lessons were Science 8-9,
English 14-16, Maths 3-4, Learning to Learn 4-5, Science 8-9 and English 11-14, then Personal & Social 14-15 earlier in
this run, so a lesson aged 2-11 was due with Maths or Learning to Learn by rotation. Every unbuilt v1 Learning to Learn
topic for ages 2-13 is built or skipped, and the young v1 Maths left in the ranker overlap built lessons (checked by title
and key idea for number words, place value, shapes, time, money and fractions). Checked against lesson titles, key ideas,
kid text and labs on 8 Dec 2026:
- Use your hands to think: gesture as you explain (Learning to Learn 9-10): when you explain or work out a problem, let
  your hands move: point, group and trace, because gesturing while you explain can help you think and remember.
  Goldin-Meadow, Nusbaum, Kelly and Wagner (2001, Psychological Science 12(6), 'Explaining math: gesturing lightens the
  load'): children about 10 years old remembered more words while explaining a sum when their hands were free than when
  told to keep them still, mainly on longer (three-word) lists. Goldin-Meadow, Cook and Mitchell (2009, Psychological
  Science 20(3), 'Gesturing gives children new ideas about math'): third and fourth graders (ages 9-10) taught to point a
  V-hand at the two numbers that make the blank in 6 + 3 + 4 = __ + 4, then at the blank, learned more than children
  taught the words alone, and the gain came through adding the grouping idea to their words. Hu, Ginns and Bobis (2015,
  Learning and Instruction 35, 'Getting the point: tracing worked examples enhances learning'): Year 5 pupils who traced
  worked examples with a finger solved more of the harder new problems; tracing on the paper beat tracing above it.
  'Thinking aloud' (8-9) is speech only, 'Drawing to Help Me Think' draws on paper, 'Say it out loud to remember it' (7-8)
  is saying key words, 'Learning from worked examples' (7-9) studies examples without tracing, and 'What the equals sign
  means' (6-7) teaches the meaning of =, not gesture. No lesson teaches using gesture and finger tracing to learn."""
from dsl import T, M

LL = "Learning to Learn"

# ---------------------------------------------------------------- Learning to Learn, ages 9-10 (gesture and tracing)
T("y61_hands_think", M, LL, "Use your hands to think: gesture as you explain", "9-10",
  "When you explain or work out a problem, use your hands as well as your words: point to the parts, group them with a V of two fingers, show sizes and movements, and trace worked examples with a finger; children aged about 10 remembered more words while explaining a sum when their hands were free than when they kept them still, mainly when there was more to remember (Goldin-Meadow et al. 2001); children taught to point a V-hand at the two numbers that make the blank in 6 + 3 + 4 = __ + 4 learned more than children taught the words alone, and the gain came when they then said the idea in words (Goldin-Meadow, Cook and Mitchell 2009); Year 5 pupils who traced worked examples with a finger solved more of the harder new problems, and tracing on the paper helped more than tracing in the air above it (Hu, Ginns and Bobis 2015); gesture helps but does not replace understanding: the hands must point at the right parts.",
  ["Points a V-hand at the two numbers that make the blank in a problem such as 6 + 3 + 4 = __ + 4, then at the blank",
   "Says that keeping the hands still while explaining can make remembering harder, especially with more to remember",
   "Puts into words what a gesture shows, such as 'I added 6 and 3 to get the blank'",
   "Traces the key parts of a worked example with a finger, on the page"],
  "When {{name}} explains a sum or a science idea, ask them to show you with their hands too: point to each part, trace the steps on the page, and then say in words what their hands showed.",
  [], [("pr_think_aloud", "s", "Explaining your thinking out loud comes before adding gestures to the explanation"),
       ("y8_worked_examples", "s", "Studying worked examples comes before tracing their key parts with a finger"),
       ("mt_oIzycTBeE4", "s", "Knowing the equals sign means 'the same as' lets the V-hand group numbers to make both sides equal")])
