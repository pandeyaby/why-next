"""Wave 70 (10 Dec 2026): one new Learning to Learn topic aged 6-7, because the last six lessons were Science 6-7,
Science 15-17, English 8-9, Maths 9-11, Science 11-12 and Personal & Social 3-4, so Learning to Learn, English and Maths
were next by rotation with ages 5-7 and 14-16 due. Every young v1 and ext Learning to Learn topic without a lesson
overlaps a built one (see 'skipped' in learn/pipeline/queue.json), and ext English at ages 5-6 clashes with the v1
cluster summaries, so the new topic is an ext Learning to Learn topic at age 6 (ext summary exists).
Checked against lesson titles, key ideas, kid text and labs on 10 Dec 2026:
- Too easy, just right, too hard: picking a challenge (Learning to Learn 6-7): when you get every question right
  first go, quickly, you are practising what you already know, not learning something new; when you get almost
  everything wrong even after a think or a hint, you are stuck; you learn most from a task where you get some right
  at first, slip on some, and can fix the slips with a think or a small hint (the zone of proximal development,
  Vygotsky 1978: what a child can do with help; scaffolding, Wood, Bruner and Ross 1976; people study best in the
  'region of proximal learning', Metcalfe and Kornell 2005, JEP: General 134(1); desirable difficulties, Bjork and
  Bjork 2011; Wilson, Shenhav, Straccia and Cohen 2019, Nature Communications 10: learning is fastest when about
  85% of tries are right). Children often think getting everything right means they are learning most (fluency
  feels like learning: Kornell and Bjork 2008, Psychological Science 19(6)), or that the hardest task is always
  best. So: if it is all right and fast, move up one level; if it is all wrong even with a hint, move down one level
  or ask for help; easy work is still good for practising to get quick. Reading at about 93-97% of words known is
  the usual 'instructional level' (Gickling and Armstrong 1978; Treptow, Burns and McComas 2007, Journal of
  Behavioral Education 16). 'Noticing when something is tricky' (4-5) teaches spotting signs that a job is tricky
  and what to do next, 'Persisting When It's Hard' (5-7) teaches trying a different way after a mistake, 'Asking for
  Help' (5-6) teaches having a go first, 'Getting better with practice' (4-5) teaches that practice makes a task
  easier, 'Things I am good at and things I am practising' (6-7) teaches sorting skills into good at and practising,
  and 'Knowing what good looks like' (6-7) teaches success criteria. No lesson teaches choosing the level of a
  task: telling too easy, just right and too hard from how your tries go, and moving up or down a level."""
from dsl import T, M

LL = "Learning to Learn"

# ---------------------------------------------------------------- Learning to Learn, ages 6-7 (picking a just-right challenge)
T("y70_just_right", M, LL, "Too easy, just right, too hard: picking a challenge", "6-7",
  "Tell whether a task is too easy, just right or too hard from how your tries go, and choose the level you learn most from: too easy is when you get every one right first go, quickly, so you are only practising what you already know; too hard is when you get nearly all wrong even after a think or a small hint, so you are stuck; just right is when you get some right at first, slip on some, and can fix the slips with a think or a hint; so if it is all right and fast, move up one level, and if it is all wrong even with a hint, move down one level or ask for help; getting everything right does not mean you learned the most, the hardest task is not always the best, and easy work is still useful for practising to get quick (the zone of proximal development, Vygotsky 1978; Metcalfe and Kornell 2005, the region of proximal learning; Wilson et al. 2019, learning is fastest when about 85% of tries are right).",
  ["Says whether a task was too easy, just right or too hard from how their tries went, not from how it felt",
   "Says that a task where they got some wrong and fixed them taught them more than one where they got all right",
   "Moves up one level after all right first go, and down one level or asks for help when stuck even with a hint",
   "Says that easy practice is still useful for getting quick, but it is not where new learning happens"],
  "After {{name}} does a page of sums or reads a page, ask: 'Was that too easy, just right or too hard? How do you know?' If they got all right first go, try the next level together.",
  [], [("ey_tricky", "s", "Noticing when a job is tricky comes before using how tricky it is to pick the right level"),
       ("mt_S4G6GLKr1-", "s", "Keeping going and fixing slips when it is hard is what a just-right challenge asks for")])
