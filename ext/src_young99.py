"""Wave 99 (24 Dec 2026, ~noon run): two new topics aged 3-5, Personal & Social 3-4 and Mathematics 4-5. The previous run
(~6 AM) built Learning to Learn 3-4 and English 3-4, so Personal & Social is due by rotation, with Maths; both lessons are
aged 2-11 (the last six lessons are 6 of 6 ages 2-11). Every young v1 Personal & Social topic without a lesson is built or
skipped as an overlap, and the open young v1 Maths topics are overlaps too, so both are new.
Checked against lesson titles, key ideas, kid text and labs on 24 Dec 2026:
- Red light, green light: stop when it says stop (Personal & Social 3-4): 'Waiting for my turn' (3-4, waiting in a line),
  'Stop, Think, Then Choose' (7-9, weighing options before a choice), 'Feelings Versus Actions' (6-8), 'Patience and
  Delayed Gratification' (5-7), 'Simple Calming Strategies' and 'Rules that keep us safe'. No young lesson teaches
  inhibitory control through a stop-and-go game: move on green (or while the music plays), freeze the moment it says
  stop (red), hold still until go, and listen for the signal instead of copying the others. Self-regulation, DfE
  Development Matters 2021 PSED 3-4; response inhibition games such as red light, green light and musical statues.
- How many more? Count the ones left over (Mathematics 4-5): 'Which has more?' (3-4, which group has more, fewer or
  the same), 'Counting up to five things', 'One More Each Time' (4-6), 'Subtraction as taking away or separating' (4-6)
  and 'Odd and even numbers' (pairs). No young lesson asks how many more: match the two groups one to one, count the
  ones left over, and that number is how many more; add that many to the smaller group to make them the same.
"""
from dsl import T, U, M, P, C

SRR, CC = "Self-Regulation & Resilience", "Counting & Cardinality"

# ---------------------------------------------------------------- Personal & Social, ages 3-4 (stop-and-go games)
T("y99_freeze", P, SRR, "Red light, green light: stop when it says stop", "3-4",
  "Play a stop-and-go game: when the signal says go (a green light, or music playing), move, jump or dance; the moment it says stop (a red light, or the music stops), freeze and hold still, like a statue, until it says go again; listen for the signal yourself and do not just copy the others; stopping your body when you want to keep going is something you can practise and get better at (stop, go, freeze, statue, signal, wait; DfE Development Matters 2021 PSED 3-4 self-regulation; red light, green light and musical statues).",
  ["Moves on the go signal and freezes on the stop signal",
   "Holds still, like a statue, until the signal says go again",
   "Listens for the signal instead of copying the other players",
   "Stops the body even when it wants to keep moving"],
  "Play red light, green light with {{name}}: say 'Green light, go!' and 'Red light, stop!' and freeze together. Ask, 'What do you do when it says stop?'",
  [], [("ey_waiting", "s", "Waiting for a turn is early self-control; stopping your body on a signal practises it in a game")])
U("y99_freeze", "mt_RhntJz7p_6", "s", "Stopping your body on a signal is an early form of stopping before you act and then choosing")

# ---------------------------------------------------------------- Mathematics, ages 4-5 (how many more)
T("y99_how_many_more", C, CC, "How many more? Count the ones left over", "4-5",
  "Find how many more one group has than another: match the two groups one to one, one thing from each group in a pair; the things left over, with no partner, show how many more; count only the leftovers, not the whole bigger group; to make the groups the same, give the smaller group that many more, or take that many away from the bigger group; if nothing is left over, the groups are the same, so there are 0 more (how many more, left over, match, pair, the same, compare; DfE Development Matters 2021 Mathematics 3-4 and Reception; EYFS ELG Numerical Patterns).",
  ["Matches two groups one to one to compare them",
   "Counts the things left over to say how many more one group has",
   "Counts only the leftovers, not the whole bigger group",
   "Makes two groups the same by adding the leftovers to the smaller group"],
  "Put 5 toy cars in a row and 3 toy buses in a row under them with {{name}}. Match each bus with a car. Ask, 'How many cars have no bus? So how many more cars are there?'",
  [], [("ey_more_less", "h", "Knowing which group has more comes before saying how many more it has")])
U("y99_how_many_more", "mt_zuKAX6lcYR", "s", "Counting the leftovers when two groups are matched is the start of finding a difference by subtraction")
