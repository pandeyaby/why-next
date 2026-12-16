"""Wave 87 (15 Dec 2026, ~6 PM run): one new young topic, English 6-7. The last six lessons were 3-4, 12-14, 4-6, 6-7,
3-4 and 9-10; the noon run named English, Learning to Learn and Personal & Social, and ages 5-7 and 11-14, as due next.
Every unbuilt young v1 English topic is skipped as an overlap. v1 has Grammar & Punctuation cluster summaries for ages
5-10, so the topic sits in English Thinking at age 6 (choosing the joining word is a choice about how two ideas relate).
Checked against lesson titles, key ideas, kid text and labs on 15 Dec 2026:
- And, but or or? Picking the joining word (English 6-7): 'Joining Words with And' (306, flagand) teaches only and
  (join two things, join two sentences, lists, break up a chain of ands); 'Grammar Terms: Clauses and Conjunctions'
  (344, flagclause, 7-9) names co-ordinating and subordinating conjunctions and the flip test but never asks which
  co-ordinating word fits the meaning; 'Commas Before Joining Words' (848, 9-11) is about the comma in a compound
  sentence; 'Answering why questions with because' (4-5) is because only. No lesson teaches choosing between and, but
  and or by what the two parts mean: and adds a part that goes along with the first; but joins a part that is
  different from what you would expect, or the opposite; or gives a choice, so only one of the two happens; the same
  two parts joined by and or by or mean different things (we can go to the park and go swimming: both; or: only one);
  and the usual slip is using and for everything. DfE (2013) National Curriculum in England, English Appendix 2,
  Year 2: 'Subordination (using when, if, that, or because) and co-ordination (using or, and, or but)'; Bloom, Lahey,
  Hood, Lifter and Fiess (1980), Journal of Child Language 7: 235-261 (and is the first connective children use, and
  it is used for many meanings before but and other connectives appear); Cain, Patson and Andrews (2005), Journal of
  Child Language 32: 877-892 (young readers' choice of the right connective in a gap depends on the meaning link)."""
from dsl import T, P

ET = "English Thinking"

# ---------------------------------------------------------------- English, ages 6-7 (co-ordination: and, but, or)
T("y87_and_but_or", P, ET, "And, but or or? Picking the joining word", "6-7",
  "Choose the joining word (co-ordinating conjunction) that fits what two parts of a sentence mean: and adds a part that goes along with the first (I have a cat and I have a dog); but joins a part that is different from what you would expect, or the opposite of it (I wanted to play outside but it was raining); or gives a choice, so only one of the two happens (Do you want milk or juice?); notice that the same two parts joined by and or by or mean different things (we can go to the park and go swimming means both, with or only one); and catch the common slip of using and for everything, even when the second part goes against the first (DfE 2013, National Curriculum English Appendix 2, Year 2: co-ordination using or, and, or but).",
  ["Joins two parts with and when the second part goes along with the first",
   "Joins two parts with but when the second part is a surprise or the opposite",
   "Uses or to give a choice and says that only one of the two will happen",
   "Says how the meaning changes when and is swapped for or, and fixes and where but fits"],
  "Start a sentence and let {{name}} finish it three ways: 'I like apples and...', 'I like apples but...', 'Do you want an apple or...?' Then play 'and or but?': say two parts, like 'It was sunny ... we took an umbrella', and ask which joining word fits and why.",
  [], [("mt_YXVQaufkKO", "h", "Joining two sentences with and comes before choosing between and, but and or by what the two parts mean"),
       ("mt_N8CpN1EJrP", "s", "Building a whole sentence with a who and a doing part comes before joining two such parts with the right word")])

# (no foundation edge: ext/build.py allows them only for topics that start at age 4 or below; it sits under v1
#  'Grammar Terms: Clauses and Conjunctions' as a sibling instead)
