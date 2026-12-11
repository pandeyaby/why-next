"""Wave 72 (11 Dec 2026): one new English topic aged 8-9, because this run's first lesson was Maths 16-18
('Standardising with z-scores'), so the second had to be aged 2-11, and English was first by rotation (the last
runs built Science, Personal & Social, Learning to Learn and Maths). Every young v1 and ext English topic without a
lesson overlaps a built one, and ext English at ages 5-7 clashes with the v1 cluster summaries, so the new topic is
an ext topic in English Thinking at age 8 (ext summary exists).
Checked against lesson titles, key ideas, kid text and labs on 11 Dec 2026:
- Riddles and jokes: one word, two meanings (English 8-9): a riddle or joke works by a trick word: the question
  makes you think of one meaning and the answer switches to the other (What has hands but cannot clap? A clock:
  hands on your arms, hands on a clock); some tricks use two words that sound the same (What is black and white and
  read all over? A newspaper: read and red); a joke with no second meaning is just silly, not a riddle; to get a
  riddle, find the word that does two jobs and say both meanings; to make one, pick a word with two meanings, ask
  about the first and answer with the second. McGhee (1979, 2002): from about age 6 or 7 to 10 or 11 children
  discover that one word can have two meanings and enjoy riddles and puns built on them; Zipke (2008), The Reading
  Teacher 62(2): 128-137, and Zipke, Ehri and Cairns (2008): third graders taught to find and explain homonyms and
  ambiguous sentences with riddles improved comprehension monitoring and passage comprehension; Yuill (1998):
  riddle appreciation and poor text comprehension; CCSS L.3.5a (literal and nonliteral meanings in context),
  L.2.4 and L.4.5; NC 2013 Years 3-4 reading ('discussing words and phrases that capture the reader's interest and
  imagination').
  'Words with two meanings: bat, bark and duck' (4-5) uses the rest of a sentence to choose the one meaning that is
  meant; 'Homophones' (7-9) chooses a spelling for a sound; 'Homographs' (8-9) changes how a word is said; 'Literal
  vs Figurative Language' (8) is idioms, similes and metaphors; 'Joking or hurting?' (6-7) is about kindness, not how
  a joke works. No lesson teaches how a riddle or pun uses both meanings on purpose, how to explain one, or how to
  build one."""
from dsl import T, L

ET = "English Thinking"

# ---------------------------------------------------------------- English, ages 8-9 (riddles and two meanings)
T("y72_riddles", L, ET, "Riddles and jokes: one word, two meanings", "8-9",
  "Understand and make riddles and jokes that play with words: a riddle has a trick word that does two jobs, so the question makes you think of one meaning and the answer switches to the other (What has hands but cannot clap? A clock: the hands on your arms, the hands on a clock; Which bank has no money? A river bank); some riddles use two words that sound the same (What is black and white and read all over? A newspaper: read and red); a joke with no second meaning is just silly, not a word trick; to explain a riddle, name the trick word and say both meanings; to make a riddle, pick a word with two meanings, ask about the first meaning and answer with the second, and check that the answer really switches (McGhee 1979 and 2002, the riddle stage from about 7 to 11; Zipke 2008, The Reading Teacher 62(2), riddle and ambiguity training with third graders; CCSS L.3.5a).",
  ["Finds the trick word in a riddle and says both of its meanings",
   "Tells a riddle that uses one word with two meanings from one that uses two words that sound the same",
   "Tells a word-trick joke from a joke that is just silly",
   "Makes a riddle by asking about one meaning of a word and answering with the other"],
  "Swap riddles with {{name}} at dinner. After each one, ask: 'Which word did the trick? What did you think it meant at first, and what did it mean in the answer?' Then try to make a new one together from a word like ring, bark or bat.",
  [], [("y37_two_meanings", "h", "Knowing that one word can name two different things is the trick every word riddle is built on"),
       ("mt_37QCuGOxFe", "s", "Knowing that see and sea sound the same but mean different things comes before riddles built on sound-alike words"),
       ("mt_SUOhjmRqv9", "s", "Telling literal from figurative meaning goes with noticing when a riddle's answer switches to a meaning you did not expect")])
