"""Wave 44 (3 Dec 2026): one new young Learning to Learn topic, because the last six lessons were Science 9-11, English
11-14, Maths 4-5, English 4-5, Personal & Social 4-5 and Maths 13-15, so young Learning to Learn (last built 2 Dec) was
due by rotation, and the ranker holds no Learning to Learn topic for ages 2-13 without a lesson. It fills a gap, checked
against lesson titles, key ideas, kid text and labs on 3 Dec 2026:
- Moving breaks: get up, move, then get back to work (Learning to Learn 8-9): noticing that attention has drifted after
  a long time sitting still (fidgeting, reading the same line again, staring out of the window) and using a short active
  break (a couple of minutes of stretching, jumping or walking) to get back on task, then going straight back to the
  work. Mahar et al. (2006, Medicine and Science in Sports and Exercise 38(12), 'Effects of a classroom-based program on
  physical activity and on-task behavior'): third and fourth graders were on task in about 71 of 100 observations before
  a 10-minute 'Energizers' activity and about 79 of 100 after it (ES = 0.60); the least on-task pupils improved by 20
  points. Watson, Timperio, Brown, Best and Hesketh (2017, IJBNPA 14:114) meta-analysis: classroom physical activity
  improved on-task behaviour (SMD 0.60) but showed no clear effect on cognitive tests, so a moving break helps you settle
  back to work; it does not make you cleverer. UK Chief Medical Officers (2019): children should move for an average of
  60 minutes a day and break up long periods of sitting. 'Paying attention to one thing' (2-3) keeps eyes on one task;
  'Time and Attention Management' (9-11) orders jobs and costs task switching; 'Screen time: knowing when to switch off'
  (4-5) is about turning screens off; 'Sleep helps learning' (8-9) is about sleep. No lesson teaches spotting drifting
  attention and using a short moving break to get back on task."""
from dsl import T, P

LL = "Learning to Learn"

# ---------------------------------------------------------------- Learning to Learn, ages 8-9 (active breaks)
T("y44_move_break", P, LL, "Moving breaks: get up, move, then get back to work", "8-9",
  "Notice the signs that your attention has drifted after a long time sitting still (fidgeting, reading the same line again, staring out of the window, yawning) and use a short moving break to get back on task: a couple of minutes of stretching, star jumps or a walk to get a drink of water, then straight back to the work; know that in a classroom study children were on task more after a short active break, not less (Mahar et al. 2006: about 71 of 100 observations on task before, about 79 after), so moving does not make you too excited to settle; a still break with a screen keeps you sitting and is hard to stop, so it is not a moving break; a break is short and you go back to the same work afterwards; and a moving break helps you settle back to work but does not make you cleverer (Watson et al. 2017)",
  ["Names two signs that attention has drifted",
   "Sorts moving breaks from still breaks, such as a screen",
   "Says that children were on task more after a short moving break, not less",
   "Puts the steps in order: notice, move for a couple of minutes, go straight back to the work"],
  "When {{name}} has been reading or doing homework for a while and starts to fidget, ask: 'Is your attention drifting? Try two minutes of stretches or star jumps, then come straight back to the next line.'",
  [], [("ey_paying_attention", "s", "Keeping attention on one thing comes before noticing when it drifts and using a moving break to bring it back"),
       ("ey_tricky", "s", "Noticing that something feels tricky comes before noticing that your attention has drifted"),
       ("mt_Iwg2diBSyW", "s", "Using a simple strategy to settle a feeling comes before using a moving break to settle back to work"),
       ("mt_cxJRc15osy", "s", "Knowing the body needs exercise comes before choosing a break that moves the body")])
