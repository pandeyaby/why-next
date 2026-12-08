"""Wave 35 (1 Dec 2026): one new young English topic, because English and Learning to Learn were due (the last six
lessons were Maths three times, Science twice and Personal & Social once) and every young v1 English topic without a
lesson already overlaps an existing lesson. Young Learning to Learn ideas were checked and dropped as overlaps on 1 Dec
2026 (distractions: 'Paying attention to one thing' and 'Time and attention management'; peer feedback: 'Giving and
Receiving Feedback'; confidence: 'Knowing what you don't know' and 'Feeling of not understanding'; rule switching:
'Sorting by colour, size and shape'; actions to remember: 'Learning songs and rhymes by heart'). It fills a gap,
checked against lesson titles, key ideas, kid text and labs on 1 Dec 2026:
- Reading signs and logos around us (English, Phonics & Word Reading 3-4): environmental print. 'Understanding print'
  (4-6) is print in a book: top to bottom, left to right, gaps between words, letters in words. 'Writing labels and
  captions' (4-5) is writing them. 'Knowing all letters' (4-6) is the alphabet. No lesson mentions environmental print,
  logos, or reading the signs, packets, shop fronts, bus and door numbers around a child. Development Matters (DfE
  2021), 3- and 4-year-olds, Literacy: 'Notice some print, such as the first letter of their name, a bus or door
  number, or a familiar logo' and 'Understand the five key concepts about print', first of them 'print has meaning'.
  Masonheimer, Drum and Ehri (1984), Journal of Reading Behavior 16(4): pre-readers who 'read' logos in context mostly
  could not read the same words in plain print and did not notice a changed letter (XEPSI for PEPSI), so they were
  reading the picture, colour and place, not the letters. Neumann, Hood, Ford and Neumann (2012), Journal of Early
  Childhood Literacy: pointing out the letters in environmental print with a child helps letter knowledge. Ages 3-4,
  below every v1 English topic."""

from dsl import T, U, C

PWR = "Phonics & Word Reading"

# ---------------------------------------------------------------- English, ages 3-4 (environmental print)
T("y35_env_print", C, PWR, "Reading signs and logos around us", "3-4",
  "Notice the print all around us, on signs, shop fronts, packets, labels, buses and doors, and know that it says something: a sign tells you what to do or where to go; use clues such as the picture, the colour, the shape and where the sign is to guess what it says; then look at the letters, because the letters are what say the word: the same word in plain black letters still says the same thing, and a sign with different letters says something different even in the same colours; spot letters you know, like the first letter of your own name, and the numbers on buses and front doors",
  ["Points to signs, packets and labels and says that they tell us something",
   "Uses the picture, colour and place to guess what a sign says, such as STOP or the toilet sign",
   "Finds the first letter of their own name on a sign or a packet",
   "Finds the number on a bus or a front door"],
  "On your next walk or trip to the shops, play 'sign spotting' with {{name}}: stop at a sign, ask 'What do you think it says? How do you know?', then point to the letters as you read it together. Can {{name}} find the first letter of their name?",
  [], [("y11_shared_book", "s", "Sharing books shows that print says something, before spotting print on signs and packets"),
       ("y11_everyday_words", "s", "Naming everyday things gives the words that signs and labels say")])

# ---------------------------------------------------------------- foundation edge: a v1 topic that builds on it
U("y35_env_print", "mt_1KCwbGvm1F", "s", "Knowing that signs and labels say something comes before learning how print in a book works")
