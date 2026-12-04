"""Wave 47 (4 Dec 2026): one new young Learning to Learn topic, because the last six lessons were Science 14-16, Maths
4-5, Science 5-6, English 4-5, Personal & Social 6-7 and Maths 15-17, so young Learning to Learn (last built 3 Dec) was
due by rotation, and the ranker holds no Learning to Learn topic for ages 2-13 without a lesson. It fills a gap, checked
against lesson titles, key ideas, kid text and labs on 4 Dec 2026:
- Music while you study: songs with words get in the way (Learning to Learn 9-10): background sound that contains words
  (a song with lyrics, the TV, people chatting) gets in the way of reading and of remembering words, even when you try
  to ignore it, because it reaches the same inner voice you use to read and rehearse words; steady sounds without words
  (a fan, rain) and music without words get in the way much less; quiet is best for reading, spelling and learning facts;
  liking the song does not stop it getting in the way; and for jobs that do not use words (tidying, running, colouring
  in) music is fine and can make them more fun. Salame and Baddeley (1982, JVLVB 21; 1989, QJEP 41A): unattended speech,
  even in a foreign language, disrupts memory for visually presented digits and words, vocal music more than
  instrumental music, while steady noise does not reliably disrupt; Jones and Macken (1993, JEP:LMC 19) changing-state
  sounds disrupt more than steady ones; Perham and Currie (2014, Applied Cognitive Psychology 28): reading comprehension
  was best in quiet and with non-lyrical music (no significant difference), and worse with lyrical music whether it was
  liked or disliked; Klatte, Bergstrom and Lachmann (2013, Frontiers in Psychology 4:578) review: children are more
  disrupted by background speech than adults. 'Paying attention to one thing' (2-3) is one toy at a time and mentions
  background TV only in the adult notes; 'Time and Attention Management' (9-11) orders jobs and costs task switching;
  'Moving breaks' (8-9) is about active breaks. No lesson teaches choosing background sound for a task."""
from dsl import T, P

LL = "Learning to Learn"

# ---------------------------------------------------------------- Learning to Learn, ages 9-10 (background sound)
T("y47_bg_words", P, LL, "Music while you study: songs with words get in the way", "9-10",
  "Choose the background sound to fit the job: sound with words in it (a song with lyrics, the TV, people chatting nearby) gets in the way of reading, spelling and remembering words, even when you try to ignore it, because the words reach the same inner voice you use to read and to say things over in your head; music without words and steady sounds such as a fan or rain get in the way much less; quiet is best for reading and learning words and facts; liking a song does not stop its words getting in the way (Perham and Currie 2014: reading scores were lower with songs with words, liked or not, than in quiet or with music without words); and for jobs that do not use words, such as tidying, running or colouring in, music with words is fine and can make the job more fun",
  ["Says that background words, such as song lyrics or the TV, get in the way of reading and remembering words",
   "Says that music without words and steady sounds get in the way much less, and quiet is best for reading",
   "Says that liking a song does not stop its words getting in the way",
   "Chooses quiet or wordless sound for a reading job and is happy to have songs on for a job with no words"],
  "Before homework, ask {{name}}: 'Does this job use words, like reading or spellings? Then does the sound on have words in it? If both are yes, turn the words off: quiet, or music with no singing.'",
  [], [("ey_paying_attention", "s", "Keeping attention on one thing comes before choosing a background sound that does not pull attention away"),
       ("mt_HoJGVsMO7H", "s", "Dealing with distractions before starting a job comes before choosing which background sounds are a distraction for which jobs"),
       ("y11_jot", "s", "Knowing that you can only hold a few things in your head comes before seeing why background words crowd them out")])
