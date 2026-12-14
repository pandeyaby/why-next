"""Wave 82 (14 Dec 2026, ~6 AM run): one new young Maths topic. The last three lessons were Personal & Social 2-3,
English 4-6 and Science 5-7, so this run may take one older slot and must keep one lesson aged 2-11; Maths and
Learning to Learn were next by rotation, and Maths 7-11 is the least covered young Maths cell (113 of 303 v1 topics
with a flagship). Every young v1 Maths topic left in the ranker list overlaps a built lesson (checked on 14 Dec 2026:
'Equivalent fractions on a number line' ~ 13 'Equivalent fractions', 'Translating and reflecting shapes' ~ 532
'Transformations on a grid', 'Degrees and turns' ~ 505 'Types of angles' and 703 'Measuring angles', 'Negative numbers
in context' ~ 72 and 1087, 'Counting forwards and backwards (age 6+)' ~ 607 '10 More or 10 Less'). v1 has Maths
cluster summaries for every domain at ages 5 to 10 except Algebra and Ratio & Proportion, and v1 files 'Sets & Venn
Diagrams' (12-14) under Probability, so the new topic is Probability at age 7 (no v1 or ext Probability summary below
12). Checked against lesson titles, key ideas, kid text and labs on 14 Dec 2026:
- Venn and Carroll diagrams: sorting by two rules (Maths, Probability 7-9): 'Sorting into categories' and 'Pictograms
  and tally charts' (484) sort by one rule; 'Classifying quadrilaterals by properties' (918) is a family tree of
  quadrilaterals; 'Odd and even numbers' (741) and 'Factors, multiples, and primes' (472) name the properties but never
  sort by two at once; 'Mutually exclusive events and the OR rule' (1105, ages 15-16) fills a Venn diagram to count
  probabilities. No lesson for ages 2-11 has a Venn or Carroll diagram. Venn and Carroll diagrams are not named in the
  primary National Curriculum for England (2013), but they are the standard classroom tool for its sorting objectives
  (Year 2 statistics: 'sorting the categories by quantity'; Year 2 geometry: 'compare and sort common 2-D and 3-D
  shapes and everyday objects'; Years 3-4: sort shapes and numbers by properties); NCETM's Year 3 statistics guidance
  says children 'sort and classify objects, numbers or shapes according to two criteria, and display this work on
  Venn and Carroll diagrams'; the DfE's non-statutory Mathematics guidance: key stages 1 and 2 (2020) has a Year 5
  task placing 1 to 30 on a Venn diagram for factors and multiples; and Venn diagrams are statutory from Key Stage 3,
  which is where v1 'Sets & Venn Diagrams' starts. The slips taught are the ones teachers report: putting a thing
  that fits both rules in one circle only, leaving out things that fit neither rule (they belong inside the box but
  outside both circles), reading 'not even' as a separate rule rather than the opposite, and thinking a Carroll
  diagram sorts differently from a Venn diagram (each Carroll box matches one Venn region)."""
from dsl import T, C

PR = "Probability"

# ---------------------------------------------------------------- Maths, ages 7-9 (Venn and Carroll diagrams)
T("y82_venn", C, PR, "Venn and Carroll diagrams: sorting by two rules", "7-9",
  "Sort numbers, shapes and objects by two rules at once on a Venn diagram and a Carroll diagram: in a Venn diagram each circle holds everything that fits one rule, the overlap holds the things that fit both rules, and things that fit neither rule go inside the box but outside both circles, so every thing has exactly one place; in a Carroll diagram one rule and its opposite (even and not even) label the columns and a second rule and its opposite label the rows, so each of the four boxes matches one region of the Venn diagram (the bottom-right box, not even and not a multiple of 3, is the neither region); read a finished diagram to answer questions such as how many are even and less than 10; an empty region still tells you something (no number fits both rules); and find the rule from where things have been put",
  ["Places numbers such as 1 to 12 on a two-circle Venn diagram for even and multiple of 3, putting 6 and 12 in the overlap",
   "Puts things that fit neither rule inside the box but outside both circles",
   "Sorts the same set on a Carroll diagram with a rule and its opposite on each side, and matches each box to a Venn region",
   "Reads a diagram to answer how many fit both rules, one rule only or neither, and works out a hidden rule"],
  "Draw two overlapping hoops on paper (or use two loops of string) and label them 'red' and 'has wheels'. Sort {{name}}'s toys: a red car goes in the middle, a red ball in the red hoop only, and a blue teddy outside both. Then swap in two new rules and sort again.",
  [], [("mt_0u4KLbvBa1", "s", "Knowing which numbers are odd and even comes before sorting numbers by even and a second rule"),
       ("mt_1VSfm9yiLn", "h", "Sorting things into groups by one rule and counting each group comes before sorting by two rules at once")])

# No foundation edge to v1 'Sets & Venn Diagrams' (12-14): ext/build.py only allows foundation edges from new topics
# that start at age 4 or below (FOUNDATION_MAX_START), so this topic sits beside it in the graph instead.
