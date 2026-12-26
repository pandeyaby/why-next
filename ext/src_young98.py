"""Wave 98 (24 Dec 2026, ~6 AM run): two new topics aged 3-4, Learning to Learn 3-4 and English 3-4. The previous run
(~midnight, 23 Dec) built Maths 4-6 and Science 4-6, so Learning to Learn and English are due by rotation, and both lessons
are aged 2-11 (the last six lessons are 6 of 6 ages 2-11). Every young v1 Learning to Learn and English topic without a
lesson is built or skipped as an overlap, so both are new.
Checked against lesson titles, key ideas, kid text and labs on 24 Dec 2026:
- What is missing? Look, say, then remember (Learning to Learn 3-4): 'Remembering where things are: look, say, check' (3-4,
  flaglooksay: where one toy was hidden), 'Remembering what comes next' (routines), 'Learning songs and rhymes by heart',
  'Same and different: comparing two things' (4-5) and 'Guess, then check: how much will I remember?' (5-6, metamemory).
  No lesson plays the tray game (Kim's game): look at the things on a tray, say each name, cover them, one is taken away,
  and find which one is missing by remembering the set and checking what is still there. Saying the names helps; a quick
  peek is easy to forget; more things are harder to hold in mind.
- Which ball? Size and colour words that say which one (English 3-4): 'Words for things I see' (3-4, naming), 'Putting two
  words together' (2-3, 'big ball' as a two-word combination), 'Describing aloud' (4-8, describing for a listener to
  picture) and 'Expanded noun phrases' (6-7). No young lesson teaches that a describing word (adjective) tells which one:
  when two things share a name, a size or colour word picks one out; sometimes one word is not enough, and two words
  (the big red ball) pick exactly one; listen for every describing word before choosing.
"""
from dsl import T, U, M, L

LL, VOC = "Learning to Learn", "Vocabulary"

# ---------------------------------------------------------------- Learning to Learn, ages 3-4 (the tray game: what is missing)
T("y98_missing", M, LL, "What is missing? Look, say, then remember", "3-4",
  "Play the tray game: look at the things on a tray, say each name out loud, then cover them; when one thing is taken away and the tray is uncovered, say which one is missing; saying the names helps you remember, and a quick peek is easy to forget; check by looking at what is still there and thinking of what was there before; more things are harder to hold in your head, so look at each one (remember, memory, missing, tray game, look, say, check; DfE Development Matters 2021 3-4; Kim's game).",
  ["Looks at each thing on a tray and says its name",
   "Says which one thing is missing after the tray is covered and uncovered",
   "Checks by comparing what is there now with what was there before",
   "Uses saying the names to remember more things"],
  "Put three toys on a tray with {{name}}. Look and say each name, cover them with a cloth, take one away, then uncover. Ask, 'What is missing? How do you know?'",
  [], [("y28_where_memory", "s", "Remembering where a thing is put helps remember which things were on a tray")])
U("y98_missing", "mt_8dstvf-KKb", "s", "Checking what is missing by comparing now with before is an early form of checking your own work")

# ---------------------------------------------------------------- English, ages 3-4 (describing words that say which one)
T("y98_which_one", L, VOC, "Which ball? Size and colour words that say which one", "3-4",
  "When two things have the same name, a describing word (an adjective) tells which one: the big ball or the small ball, the red cup or the blue cup; sometimes one word is not enough, because two balls are big, so use two words, like the big red ball, to pick exactly one; listen for every describing word before you choose, and put the describing word before the thing: the big red ball, not the ball big red (describing word, adjective, size, colour, which one; DfE Development Matters 2021 Communication and Language 3-4; EYFS ELG Speaking).",
  ["Uses a size or colour word to say which one of two things with the same name",
   "Uses two describing words together, like big red, to pick exactly one",
   "Listens for every describing word before choosing",
   "Puts the describing words before the thing: the big red ball"],
  "Put out a big red ball, a big blue ball and a small red ball. Ask {{name}}, 'Give me the big red ball.' Ask, 'How did you know which one?'",
  [], [("y11_everyday_words", "s", "Knowing the names of things comes before using describing words to say which one")])
U("y98_which_one", "mt_4A7FYmvVhA", "s", "Using size and colour words to say which one comes before describing something aloud in detail")
