"""Wave 103 (25 Dec 2026, late morning run): two new topics aged 4-6, Science and Learning to Learn. The previous run
(Dec 25 early) built Maths and English, and the run before built Learning to Learn and Personal & Social, so Science is
the most overdue subject by rotation; Learning to Learn has the fewest lessons of the five subjects. Both are aged 2-11.
Every young v1 Science and Learning to Learn topic without a lesson is built or skipped as an overlap, so both are new.
Checked against lesson titles, key ideas, kid text and labs on 25 Dec 2026:
- High and low sounds: squeaky or deep (Science 4-6): 'Making loud and quiet sounds' (3-4) says in one line that high is
  not the same as loud; 'Voice sounds' (English 3-4) says a mouse squeaks high and a bear growls low; 'Pitch of Sounds'
  (8-9) explains pitch by how fast things vibrate. No young science lesson asks children to listen to a sound and say
  whether it is high or low, to tell high and low apart from loud and quiet, or to find that a small bell, a short bar
  or a short tube gives a high sound and a big bell, a long bar or a long tube a low one.
  DfE Development Matters 2021, Expressive Arts and Design, 3-4 (listen with increased attention to sounds) and
  Reception; NC England Music KS1 (listen with concentration, explore sounds).
- Sure or not sure yet? Say how sure you are (Learning to Learn 5-6): 'Guess, then check: how much will I remember?'
  (5-7) predicts how many pictures will be remembered; 'Checking Your Own Work' (5+) looks back at finished work;
  'Knowing what you don't know' (14+) is about calibration. No young lesson asks the child to answer, say "I'm sure"
  or "I'm not sure yet", then check: being sure is not the same as being right, and "not sure yet" is a useful signal
  to check, count again or ask.
  DfE Development Matters 2021, Mathematics Reception (check by counting again); EEF metacognition guidance
  (plan, monitor, evaluate) in its simplest form.
"""
from dsl import T, U, M, C, L

WLS, LL = "Waves, Light & Sound", "Learning to Learn"

# ---------------------------------------------------------------- Science, ages 4-6 (high and low sounds)
T("y103_highlow", C, WLS, "High and low sounds: squeaky or deep", "4-6",
  "Sounds can be high or low. A small bell, a bird or a whistle makes a high, squeaky sound. A big bell, a big drum or a cow makes a low, deep sound. High and low are not the same as loud and quiet: a big drum hit hard is loud but still low, and a tiny bell tapped gently is quiet but still high. Size often tells you: small things, short bars and short tubes usually sound higher, and big things, long bars and long tubes usually sound lower (high, low, squeaky, deep, pitch, loud, quiet; DfE Development Matters 2021 Expressive Arts and Design 3-4 and Reception).",
  ["Says whether a sound is high or low",
   "Sorts sounds into high ones and low ones",
   "Knows that loud is not the same as high",
   "Finds that small or short things usually sound higher than big or long ones"],
  "Tap a small glass and a big pan gently with {{name}}. Ask, 'Which sound is high? Which is low?' Then tap the big pan hard. Ask, 'Is it louder? Is it higher?'",
  [], [("ey_loud_quiet", "s", "Hearing loud and quiet sounds comes before telling high and low apart from loud and quiet")])
U("y103_highlow", "mt_KTSoXcO7OL", "s", "Hearing high and low sounds comes before explaining pitch by how fast things vibrate")

# ---------------------------------------------------------------- Learning to Learn, ages 5-6 (sure or not sure yet)
T("y103_sure", M, LL, "Sure or not sure yet? Say how sure you are", "5-6",
  "After you answer, say how sure you are: 'I'm sure' or 'I'm not sure yet'. Then check. Being sure is not the same as being right: you can feel sure and still be wrong, so check even when you feel sure. 'Not sure yet' is useful. It tells you to look again, count again, or ask someone before you say your answer is done (sure, not sure yet, check, right, wrong, monitor; DfE Development Matters 2021 Mathematics Reception).",
  ["Answers, then says 'I'm sure' or 'I'm not sure yet'",
   "Checks an answer even when feeling sure",
   "Uses 'not sure yet' as a sign to look again, count again or ask",
   "Changes an answer after checking shows it was wrong"],
  "Ask {{name}} a question such as 'How many buttons are on your coat?' Before checking, ask, 'Are you sure, or not sure yet?' Then count together and see.",
  [], [("y59_guess_check", "s", "Guessing how much you will remember and then checking comes before saying how sure you are about one answer")])
