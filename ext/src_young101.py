"""Wave 101 (24 Dec 2026, late run): two new topics aged 3-5, Learning to Learn 4-5 and Personal & Social 3-4. The previous run
(~6 PM) built Science 3-4 and English 3-4, so Learning to Learn and Personal & Social are due by rotation; both lessons are
aged 2-11 (the last six lessons are 6 of 6 ages 2-11). Every young v1 Learning to Learn and Personal & Social topic without a
lesson is built or skipped as an overlap, so both are new.
Checked against lesson titles, key ideas, kid text and labs on 24 Dec 2026:
- Which one does not belong? Find it and say why (Learning to Learn 4-5): 'Same and different: comparing two things' (4-5,
  compares two things part by part), 'Sorting by colour, size and shape' (Maths 3-4, puts every thing into groups by one
  rule), 'Matching pairs' (Maths 2-3) and 'Sorting & Categorising Words' (English 5+, word categories). No young lesson
  asks the child to find the odd one out in a set of three or four: look at what most of the things share, pick the one
  that does not share it, and say why ('the banana, because the others are all red'). The same set can have a different
  odd one out when you look at something else (colour, shape, size or what it is used for).
  DfE Development Matters 2021 Mathematics 3-4 (compare, sort and classify); EYFS ELG Numerical Patterns.
- Ask with words: say what you want (Personal & Social 3-4): 'Saying please and thank you' (2-3: please is for asking,
  thank you is for getting), 'Putting two words together' (English 2-3), 'Asking for Help' (5+, stuck on a job: try, then
  ask and say what you tried), 'Sharing and taking turns' and 'Keeping a chat going'. No young lesson teaches asking for
  what you want or need with words: look at the person, say the word for the thing ('milk'), add please ('milk, please'),
  ask for help with words ('help, please'), and crying, pointing or grabbing does not tell people which thing you want.
  DfE Development Matters 2021 Communication and Language 3-4 and PSED 3-4; EYFS ELG Speaking.
"""
from dsl import T, U, M, P, C, L

LL, FC = "Learning to Learn", "Friendship & Cooperation"

# ---------------------------------------------------------------- Learning to Learn, ages 4-5 (odd one out)
T("y101_odd_one", M, LL, "Which one does not belong? Find it and say why", "4-5",
  "Find the odd one out: look at a set of three or four things, see what most of them share (all red, all round, all fruit), and pick the one that does not share it. Then say why: 'The banana does not belong, because the others are all red.' Look at every thing before you choose, not just the first two. The same set can have a different odd one out when you look at something else: by colour, by shape, by size, or by what it is used for (odd one out, does not belong, the others, same, different, why; DfE Development Matters 2021 Mathematics 3-4; EYFS ELG Numerical Patterns).",
  ["Looks at every thing in a set before choosing",
   "Finds what most of the things share and picks the one that does not share it",
   "Says why it does not belong: 'because the others are all...' ",
   "Finds a different odd one out when looking at colour, shape, size or use"],
  "Put out three red apples and a yellow banana with {{name}}. Ask, 'Which one does not belong? Why?' Then ask, 'Could a different one be the odd one out if we look at shape?'",
  [], [("y25_same_different", "s", "Saying how two things are the same or different comes before finding the one thing in a set that does not belong")])
U("y101_odd_one", "mt_oL9s_bufDp", "s", "Finding the odd one out and saying why is the start of sorting words into categories")

# ---------------------------------------------------------------- Personal & Social, ages 3-4 (asking with words)
T("y101_ask_words", P, FC, "Ask with words: say what you want", "3-4",
  "When you want something, ask with words: look at the person, say the word for the thing you want ('milk'), and add please ('milk, please'). To get help, say 'help, please'. Crying, pointing or grabbing does not tell people which thing you want, so they have to guess; a word tells them. If the answer is 'not now' or 'no', you can wait or ask again later (ask, words, please, help, want, need; DfE Development Matters 2021 Communication and Language 3-4 and PSED 3-4; EYFS ELG Speaking).",
  ["Looks at the person and says the word for the thing they want",
   "Adds please when asking: 'milk, please'",
   "Asks for help with words: 'help, please'",
   "Knows that crying, pointing or grabbing does not say which thing they want"],
  "At snack time, wait for {{name}} to ask. If they point or reach, say, 'Tell me with words. What do you want?' Then give it when they say the word.",
  [], [("y8_please_thanks", "s", "Knowing that please is the word for asking comes before using words to ask for what you want")])
U("y101_ask_words", "mt_mvXufozy2s", "s", "Asking for what you want with words is the start of asking for help and saying what you need")
