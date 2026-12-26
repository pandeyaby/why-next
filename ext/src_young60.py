"""Wave 60 (8 Dec 2026): two new young topics, because the last six lessons were Personal & Social 3-4, Science 12-13,
Learning to Learn 5-7, Maths 14-16, Science 8-9 and English 14-16, so two lessons aged 2-11 were due, with Personal &
Social, Maths and Learning to Learn next by rotation and ages 2-4 and 5-7 due. Every unbuilt v1 Personal & Social,
Learning to Learn and English topic for ages 2-11 is built or skipped, and every young v1 Maths topic left in the ranker
overlaps a built lesson (see the queue notes), so both are new. Ext Maths topics must start at age 4 or below.
Checked against lesson titles, key ideas, kid text and labs on 8 Dec 2026:
- Making marks to show how many (Maths 3-4): record how many with your own marks, one mark for each thing (a line, a
  dot, a tick), so the marks remember for you; any mark works if there is one for each thing, a scribble or one big
  picture does not tell you how many; read the marks back by counting them. DfE Development Matters (2021), Three and
  Four-Year-Olds, Mathematics: 'Experiment with their own symbols and marks as well as numerals'. Hughes (1986,
  Children and Number) 'tins game': children aged 3-7 put marks on the lids of tins to show how many bricks were inside,
  then used the lids to find a tin; his kinds of marks were idiosyncratic, pictographic, iconic (one mark for each
  brick) and symbolic (numerals). 'Giving meaning to marks' (English 3-4) is about marks that say words, 'Pictograms
  and tally charts' (6-8) and 'Recording Data' (Science 5-7) use gates of 5 and charts, 'Matching numerals 1 to 5 to
  groups' (4-5) matches printed numerals, 'Showing numbers on fingers' shows numbers on hands. None asks a young child
  to make their own record of how many and read it back later.
- Who knows? Ask the one who saw it (Learning to Learn 4-5): to find out something, ask the person who saw it or who
  has been right before, not the one who guessed or got things wrong; seeing is knowing: the one who looked in the box
  knows what is in it (Pratt and Bryant 1990: children aged 3-4 judge that someone who looked inside knows the
  contents, and someone who only lifted the box does not); a person who named a ball 'shoe' is not the best one to ask
  a new word (Koenig and Harris 2005, Child Development 76, 1261-1277: by age 4 children prefer to learn a new word
  from the speaker who named familiar things right); saying it loudly or being big does not make someone right.
  'Asking questions to find out' (3-4) is asking a person and listening, with no choice between people; 'Learning by
  watching and copying', 'Fact vs opinion' (10-11) and 'Firsthand and Secondhand Accounts' (9-10) are not about
  choosing who to learn from at this age."""
from dsl import T, U, P, M

CC, LL = "Counting & Cardinality", "Learning to Learn"

# ---------------------------------------------------------------- Mathematics, ages 3-4 (own marks to record how many)
T("y60_marks_how_many", P, CC, "Making marks to show how many", "3-4",
  "Show how many with your own marks: make one mark (a line, a dot or a tick) for each thing, so the marks remember how many for you; any kind of mark works if there is exactly one for each thing, but a scribble or one picture of the whole lot does not tell you how many; read the marks back later by touching and counting each one (DfE Development Matters 2021, three- and four-year-olds: experiment with their own symbols and marks as well as numerals; Hughes 1986, the tins game: children put marks on tin lids to show how many bricks were inside, then used the lids to find the right tin).",
  ["Makes one mark for each of up to 5 things as they are counted or go past",
   "Reads back a set of marks by touching and counting each one to say how many",
   "Says why a scribble or one big picture does not show how many",
   "Uses marks on a lid or card to find which box holds 3"],
  "Put 1 to 5 bricks in three boxes. Ask {{name}} to draw marks on a sticky note on each lid to show how many are inside. Mix the boxes up, then ask: 'Which box has 3?' and let them use the marks to find it.",
  [], [("ey_count_five", "h", "Making one mark for each thing uses the same one-for-each rule as counting up to five"),
       ("ey_matching", "s", "Matching one mark to one thing is one-to-one matching on paper")])

# ---------------------------------------------------------------- Learning to Learn, ages 4-5 (choosing who to learn from)
T("y60_who_knows", M, LL, "Who knows? Ask the one who saw it", "4-5",
  "To find something out, ask the person who saw it or who has been right before, not the one who only guessed or got things wrong; seeing is knowing: the one who looked in the box knows what is inside, and the one who only lifted it does not (Pratt and Bryant 1990); a person who called a ball a 'shoe' is not the best one to ask what a new thing is called (Koenig and Harris 2005: by age 4 children choose to learn a new word from the speaker who named familiar things right); being loud, big or sure does not make someone right; and if nobody knows, look for yourself or ask someone who can find out.",
  ["Says which of two people knows what is in a box: the one who looked inside",
   "Chooses to ask the helper who named familiar things right, not the one who got them wrong",
   "Says that a loud or sure voice does not make an answer right",
   "Says what to do when nobody saw: look for yourself or ask someone who can find out"],
  "Hide a toy in a bag. Let one grown-up peek inside and the other only hold the bag. Ask {{name}}: 'Who knows what is in the bag? Why?' Then peek together to check.",
  [], [("ey_asking_questions", "h", "Asking a person to find out comes first; this lesson is choosing the right person to ask"),
       ("ey_copying", "s", "Learning by watching someone is also choosing who is worth watching")])

# ---------------------------------------------------------------- foundation edges: v1 topics that build on these
U("y60_marks_how_many", "mt_c29FaCTNsx", "s", "A tally chart is the same one-mark-for-each-thing record, grouped in gates of 5")
U("y60_who_knows", "mt_4A4RpX-Go9", "s", "Choosing a source you can trust starts with asking the one who saw it or has been right before")
