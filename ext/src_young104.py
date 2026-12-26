"""Wave 104 (25 Dec 2026, evening run): two new topics, Personal & Social (ages 4-5) and Science (ages 10-11).
Personal & Social was last built in wave 101, the longest gap of the five subjects. The last three waves were all aged
3-6, so the second topic is for ages 7-11. Every young v1 Personal & Social topic without a lesson is skipped as an
overlap, so both are new. Checked against lesson titles, key ideas and kid text on 25 Dec 2026:
- Excuse me: wait for a gap, or tell right now (Personal & Social 4-5): 'Waiting for my turn' (3-4) waits for a go,
  including for a grown-up to finish speaking; 'Keeping a chat going' (3-4) and 'Listening and Responding' wait until
  the speaker stops. None teaches how to get a busy grown-up's attention (hand on arm, wait for the gap, 'excuse me'),
  or that danger and someone hurt must be told at once without waiting.
  DfE Development Matters 2021, Communication and Language and PSED, 3-4 and Reception.
- Rusting: iron, water and air (Science 10-11): no lesson mentions rust. 'Reversible Changes' and 'Irreversible Changes'
  are about changes in general; neither runs the nail fair test or shows how paint, oil or zinc keep rust away.
  It sits in Scientific Inquiry because the lesson is a fair test.
  NC England Science Year 5 (some changes make new materials and are not usually reversible; comparative and fair
  tests); RSC Education, 'What causes iron to rust?'.
"""
from dsl import T, U, C, L

FC, SI = "Friendship & Cooperation", "Scientific Inquiry"

# ---------------------------------------------------------------- Personal & Social, ages 4-5 (excuse me)
T("y104_excuse", L, FC, "Excuse me: wait for a gap, or tell right now", "4-5",
  "When a grown-up is busy talking and you need them, you can touch their arm gently, wait for a gap, then say 'Excuse me' and what you need. Most things can wait, like showing a drawing or asking for a snack. Some things cannot wait: someone is hurt, something is dangerous, or a little one is about to get hurt. Then you say it straight away, loud and clear, even if the grown-up is talking (excuse me, wait, gap, interrupt, urgent, danger, hurt; DfE Development Matters 2021 Communication and Language and PSED 3-4 and Reception).",
  ["Waits for a gap before speaking to a grown-up who is talking",
   "Uses a gentle touch and 'Excuse me' to get attention",
   "Sorts things that can wait from things to tell right away",
   "Speaks up at once when someone is hurt or in danger"],
  "While you are talking to someone, agree a signal with {{name}}: a gentle hand on your arm. Finish your sentence, turn and listen. Later ask, 'What would you not wait to tell me?'",
  [], [("ey_waiting", "s", "Waiting a short time for a turn comes before waiting for a gap in someone's talking")])
U("y104_excuse", "mt_YbX3LD0Eca", "s", "Waiting for a gap before speaking comes before listening closely and replying to what was said")

# ---------------------------------------------------------------- Science, ages 10-11 (rusting)
T("y104_rust", C, SI, "Rusting: iron, water and air", "10-11",
  "Iron and steel rust when they are in contact with both water and air. The oxygen in the air joins with the iron and water to make rust, a new, flaky, orange-brown material. Dry air alone does not rust a nail, and water with the air boiled out and sealed off does not either. Salt makes rusting faster. Paint, oil and a zinc coat keep water and air away. Drying a rusty nail does not turn the rust back into iron (rust, iron, steel, oxygen, fair test, variable, irreversible, coating, galvanise; NC England Science Year 5).",
  ["States that iron needs both water and air to rust",
   "Runs a fair test, changing one thing at a time",
   "Explains how a coating stops rust by keeping water and air away",
   "Knows that rust is a new material and drying does not undo it"],
  "Put one steel nail in a dry jar and one in a little water with {{name}}. Predict first, then look each day for a week. Ask, 'What did we change, and what did we keep the same?'",
  [], [("mt_e3-_toGuWf", "s", "Testing materials to compare them comes before a fair test of what makes iron rust")])
