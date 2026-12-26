"""Wave 66 (9 Dec 2026): one new Learning to Learn topic aged 9-10, because the last six lessons were Science 9-11,
English 7-8, Personal & Social 6-7, Maths 8-9, Science 4-6 and English 3-4, then Personal & Social 13-14 earlier in this
run ('Growth Through Adversity'), so Learning to Learn was next by rotation and a lesson aged 2-11 was due. Every unbuilt
v1 Learning to Learn topic is aged 14-18. Checked against lesson titles, key ideas, kid text and labs on 9 Dec 2026:
- Catching your mind wandering while you read (Learning to Learn 9-10): while reading, the mind often drifts to other
  thoughts while the eyes keep moving along the lines, and readers often do not notice until later, so the lines read
  'on autopilot' do not go in (Schooler, Reichle and Halpern 2004, 'Zoning out while reading'; Reichle, Reineberg and
  Schooler 2010, Psychological Science 21(9), eye movements during mindless reading; Smallwood, Fishman and Schooler
  2007, Psychonomic Bulletin and Review 14(2), mind wandering lowers comprehension). Short self-checks catch it early:
  in Szpunar, Khan and Schacter 2013 (PNAS 110(16)) short tests between segments of a lecture roughly halved mind
  wandering. It happens more when a text is hard (Feng, D'Mello and Graesser 2013, Psychonomic Bulletin and Review
  20(3)), when interest is low (Unsworth and McMillan 2013, JEP: LMC 39(3)), the longer you read without a stop, and
  after a phone notification (Stothart, Mitchum and Yehnert 2015, JEP: HPP 41(4)). The fix: notice, stop, go back to
  the first line you cannot remember, and read on with a checkpoint after each paragraph. DfE 2013 National Curriculum
  English, Years 3-6 reading comprehension: 'checking that the text makes sense to them'.
  'Feeling of not understanding' (6-7) teaches the 'huh?' feeling when words do not make sense (here there is no such
  feeling: the eyes move on), 'Moving breaks' (8-9) teaches a movement break when attention drifts after sitting, not
  catching drift while reading, 'Reading to study: skim, scan, question' (11-12) teaches study reading, 'Music while you
  study' (9-10) teaches background lyrics, and 'Paying attention to one thing' (2-3) is staying with one toy or job.
  No lesson teaches noticing mind wandering while reading, rereading from the right line, or paragraph checkpoints."""
from dsl import T, M

LL = "Learning to Learn"

# ---------------------------------------------------------------- Learning to Learn, ages 9-10 (mind wandering in reading)
T("y66_mind_wander", M, LL, "Catching your mind wandering while you read", "9-10",
  "While you read, your mind can drift to other thoughts while your eyes keep moving along the lines; readers often do not notice until later, and the lines read on autopilot do not go in (Schooler, Reichle and Halpern 2004; Reichle, Reineberg and Schooler 2010; Smallwood, Fishman and Schooler 2007); it is normal, not laziness, and it happens more when the text is hard, when you are not interested, the longer you read without a stop, and after a phone buzzes (Feng, D'Mello and Graesser 2013; Unsworth and McMillan 2013; Stothart, Mitchum and Yehnert 2015); catch it with a quick checkpoint after each paragraph ('What did that bit say?'), because short checks between parts roughly halved mind wandering in a lecture study (Szpunar, Khan and Schacter 2013); when you catch it, stop and go back to the first line you cannot remember, not to the top of the page and not on from where your eyes are.",
  ["Says that the eyes can keep moving along the lines while the mind is somewhere else, so reading on is not proof it went in",
   "Stops at the end of a paragraph and asks 'What did that bit say?' before going on",
   "When they catch their mind wandering, goes back to the first line they cannot remember and rereads from there",
   "Names times the mind wanders more: a hard text, a boring one, reading a long time without a stop, a phone buzzing nearby"],
  "When {{name}} reads a chapter, ask them to stop after each paragraph and tell you in one sentence what it said. If they cannot, they go back to the first line they do not remember, with no fuss: everyone's mind wanders.",
  [], [("mt_klyw-tdlhP", "s", "Noticing the 'huh?' feeling when words stop making sense comes before catching a wandering mind, which gives no such feeling"),
       ("y44_move_break", "s", "Noticing that attention has drifted during a task comes before catching it while reading")])
