"""Wave 111 (1 Jan 2027): one new topic, Learning to Learn (ages 9-10): survivorship bias. When only successes remain
visible, they are real evidence about those successes but can give a false picture of all the attempts. Ask how many
started, look for the cases that dropped out, and match the record to the question.
Checked against lesson titles, key ideas, kid text and labs on 1 Jan 2027:
- 'Bias in samples and surveys' (775, Mathematics 13) covers sampling, question wording and non-response in surveys.
- 'Spotting misleading graphs and statistics' (13) covers truncated axes and cherry-picked data ranges.
- 'Testing an idea with examples and non-examples' (7-9) tests a rule with chosen examples and non-examples.
- 'Sounds right? Try it and see' (6-7, flagtrysee) tests a claim by running an experiment.
- 'Questioning Your Own Biases' (9-11) covers assumptions and confirmation bias about people.
No existing lesson taught survivorship bias: a display of true successes that hides failures because the failures are gone.
North Star pillars 1, 2 and 3.
American Mathematical Society, Bill Casselman, The Legend of Abraham Wald (2016): damage on planes that returned is only
part of the evidence. DfE 2013 National Curriculum Science, lower KS2 working scientifically: recording data and presenting
it as tables and simple graphs; asking questions about why things happen.
"""
from dsl import T, C

T("y111_survivorship", C, "Learning to Learn", "Find the missing attempts: survivorship bias", "9-10",
  "Survivorship bias happens when people judge all attempts from only the ones that succeeded or remain visible. A harbour display of boats that crossed the pond can show only true facts and still mislead: the boats that sank are missing. To judge how well something works, find out how many attempts started and include both successes and failures. A shared feature of the successes may also appear in the failures. A display of successes can still answer a narrow question, such as what is on show now (survivorship bias, selection bias, evidence, sample, frequency; Abraham Wald 1943; DfE 2013 National Curriculum Science lower KS2 working scientifically).",
  ["Explains why a display of only successes can give a wrong picture of all attempts",
   "Builds a full record that includes attempts that failed",
   "Compares two designs using every attempt of each",
   "Says which question a display of successes can still answer"],
  "Show {{name}} only the paper planes that fly furthest in a game, then ask {{name}}: 'Would these planes tell a friend how well our planes fly? Which planes should we show as well?'",
  [], [("y10_examples", "h", "Testing an idea with examples comes before asking which examples a record has left out"),
       ("y105_tryit", "s", "Checking a claim that sounds right prepares the learner to question a display of only successes")])
