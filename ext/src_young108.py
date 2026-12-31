"""Wave 108 (31 Dec 2026): one new topic, Mathematics (ages 5-6): each cut across a single uncut strip, from edge to
edge, splits one piece into two, so a straight strip has one more piece than cuts. A closed loop is different.
Mathematics had no young lesson since 25 Dec 2026; ages 5-6 Mathematics had one lesson in the last fifteen.
Checked against lesson titles, key ideas, kid text and labs on 31 Dec 2026:
- Each cut makes one more piece (Mathematics 5-6): 'Splitting shapes into equal parts' (1159, 7-8) compares equal and
  unequal parts; 'Taking apart and rebuilding' (1127, 7) takes a tower apart and keeps the same blocks; 'One More Each
  Time' counts on by one; 'Earth Is Made of Rock' (932, 5) counts stones that split; 'What is a half?' deals with fair
  sharing. None compares the number of cuts with the number of pieces, or shows that a cut loop follows another rule.
  North Star pillars 1, 2 and 3.
  DfE 2013 National Curriculum Mathematics, Year 1: count, read and write numbers to 100 in numerals; number patterns
  and relationships; solve one-step problems involving addition and subtraction. Year 2: recognise and use
  relationships. CCSS 1.OA.C.5 (count to add and subtract within 20), 1.OA.B.4 (understand subtraction).
"""
from dsl import T, C

T("y108_ribbon_cuts", C, "Algebra", "Each cut makes one more piece", "5-6",
  "Start with one straight ribbon: even with no cuts it is one piece. Each cut all the way across one piece splits that piece into two, so it adds one piece. For one straight strip, there is always one more piece than cuts, wherever the cuts are, and the pieces do not have to be the same size. Making four pieces from one straight strip needs three cuts. A ribbon joined into a closed loop is different: the first cut opens the loop into one straight strip, so a cut loop has as many pieces as cuts (forward counting, one more, inverse subtraction, invariant, pattern, counterexample; early algebraic thinking about a relationship between two quantities; DfE 2013 National Curriculum Mathematics Year 1, number and place value, addition and subtraction).",
  ["Cuts a straight ribbon to make a given number of pieces",
   "Says how many cuts are needed to make a given number of pieces",
   "Shows that moving or choosing different cut places does not change the number of pieces",
   "Uses a loop to show that the rule does not fit every ribbon"],
  "Give {{name}} a strip of paper. Ask how many pieces one cut will make, with you helping to cut using safe scissors. Then tape another strip into a loop and ask {{name}} to guess what happens before cutting it.",
  [], [("mt_sYpKWbq5ra", "h", "Knowing that one more is the next number comes before seeing that each cut adds one more piece"),
       ("mt_WcfaSfVT33", "s", "Counting each thing once lets the child count cuts and pieces separately")])
