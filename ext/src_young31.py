"""Wave 31 (29 Nov 2026): two new young topics, because English and Learning to Learn were due (the last four runs
built Maths, Science and Personal & Social) and every young v1 English and Learning to Learn topic without a lesson
already overlaps an existing lesson. Each fills a gap, checked against lesson titles, key ideas, kid text and labs on
29 Nov 2026:
- Using the right voice (English, Speaking & Listening 4-5): 'Voice sounds' (3-4) is long and short, loud and quiet,
  high and low sounds as phonological play; 'Making loud and quiet sounds' (3-4) is the science of sound; 'Asking to
  join in' (4-5) is friendship words; 'Giving clear instructions' (4-5) is the order of the words. No lesson teaches
  choosing how loud to speak for the listener and the place (voice projection in the Voice 21 Oracy Framework's
  physical strand): a whisper for one person close by or where people need quiet, a talking voice for a partner, a
  big clear voice so everyone in a group can hear, and an outdoor voice only outside or to call for help; to walk
  closer instead of shouting indoors; and that louder is not clearer: face the listener and speak slowly. Voice 21
  and Oracy Cambridge, The Oracy Framework (physical strand: voice projection, pace, clarity); Development Matters
  (2021) and the EYFS Early Learning Goal Speaking; NC England (2013) KS1 spoken language ('speak audibly and
  fluently').
- Guessing before you learn (Learning to Learn 9-10): 'Testing yourself: retrieval practice' (11-12) is recalling
  after learning; 'Learning from Mistakes' (8-9) and 'Knowing what you don't know' (14-16) cover errors and
  calibration; 'Having a go at something new' (3-4) is trying a new activity. No lesson teaches the pretesting
  (prequestion) effect: trying to answer before you are taught, even when the guess is wrong, helps you remember the
  right answer, as long as you see the right answer soon after; a thinking guess that uses what you know helps more
  than a random one; and a wrong guess does not stick when it is corrected. Richland, Kornell and Kao (2009, J Exp
  Psych: Applied); Kornell, Hays and Bjork (2009); Grimaldi and Karpicke (2012); Carpenter and Toftness (2017);
  Pan and Carpenter (2023) review of prequestion and pretesting effects, Educational Psychology Review."""

from dsl import T, U, L, M

SL = "Speaking & Listening"
LL = "Learning to Learn"

# ---------------------------------------------------------------- English, ages 4-5 (voice projection)
T("y31_right_voice", L, SL, "Using the right voice: whisper, talk or loud and clear", "4-5",
  "Choose how loud to speak for who is listening and where you are: a whisper for one person close by or where people need quiet, such as a library or a sleeping baby; a talking voice for a partner next to you; a big, clear voice so everyone in a group can hear at show and tell; and an outdoor voice only outside or to call for help; walk closer instead of shouting across a room; and know that louder is not clearer, so face your listener and speak slowly",
  ["Picks a whisper, a talking voice or a big clear voice to fit the listener and the place",
   "Walks closer to a friend across the room instead of shouting",
   "Speaks up, facing the group and not too fast, so everyone at show and tell can hear"],
  "At home, play 'which voice?': name a place or a listener (the baby is asleep, Grandma across the garden, telling the family a story) and see if {{name}} picks the right voice and shows it.",
  [], [("y11_voice_sounds", "s", "Knowing your voice can be loud or quiet comes before choosing the loudness that fits"),
       ("ey_loud_quiet", "s", "Hearing that loud sounds travel further explains why a far listener needs a bigger voice")])

# ---------------------------------------------------------------- Learning to Learn, ages 9-10 (pretesting)
T("y31_guess_first", M, LL, "Guessing before you learn (pretesting)", "9-10",
  "Know that trying to answer a question before you are taught it, even if your guess is wrong, helps you remember the right answer better than just reading it, as long as you see the right answer soon after; make a thinking guess that uses what you already know rather than a random one; that a wrong guess does not stick when it is corrected; and use it by trying the questions at the end of a chapter, or a quick quiz, before you read or watch",
  ["Says that guessing first, then checking, beats only reading the answer, even when the guess is wrong",
   "Explains that the right answer must come soon after the guess",
   "Makes a thinking guess from what they know, and tries the questions before reading a chapter"],
  "Before {{name}} reads a new chapter or watches a video for homework, ask them to guess the answers to two of the questions at the end first. Afterwards, ask which answers they remember now.",
  [], [("mt_TDUpy57QVM", "s", "Seeing mistakes as part of learning makes a wrong guess feel safe"),
       ("ey_having_a_go", "s", "Having a go before you know the answer is the habit a pretest builds on")])

# ---------------------------------------------------------------- foundation edge: a v1 topic that builds on it
U("y31_right_voice", "mt_sXRHr7tfS5", "s", "Engaging listeners builds on speaking loud and clear enough for the group to hear")
