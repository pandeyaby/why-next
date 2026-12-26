"""Wave 75 (11-12 Dec 2026, ~11:49 PM run): one new young English topic aged 3-4. The last three lessons were 9-10,
12-14 and 8-9, so the next lesson had to be aged 2-11; English was next by rotation and ages 2-5 were due. Every young
v1 and ext English topic without a lesson is built or skipped, so this fills a gap. Checked against lesson titles, key
ideas, kid text and labs on 11 Dec 2026:
- Keeping a chat going: my turn, your turn (English, Speaking & Listening 3-4): 'Listening and Responding' (4-11)
  is waiting for the speaker to finish, showing you are listening and giving an answer that fits, plus hands up in a
  group; 'Putting two words together' (2-3) joins two words; 'I, me, my and you' (3-4) is pronouns; 'Exploring Ideas
  Through Talk' (4-6) is maybe, what if and yes-and to grow ideas; 'Giving clear instructions' (4-5) and
  'Answering why questions with because' (4-5) are single turns. No lesson teaches how a back-and-forth chat keeps
  going for many turns: turns go back and forth like a ball, one at a time; a turn is about the same thing the other
  person said (staying on topic); a one-word answer ('Yes.') or a jump to something else stops the chat; adding a bit
  more and asking a question back ('What about you?') hands the turn back; and to start a chat you go close, say
  hello and the person's name, then say or ask something about what they are doing. DfE Development Matters 2021,
  3 and 4 year olds, Communication and Language: 'Can start a conversation with an adult or a friend and continue it
  for many turns'; EYFS 2021 ELG Listening, Attention and Understanding: 'hold conversation when engaged in
  back-and-forth exchanges'; serve and return (Harvard Center on the Developing Child); adult-child conversational
  turns, more than the number of words heard, were linked to language scores and Broca's area activity in 4-6 year
  olds (Romeo et al. 2018, Psychological Science 29(5))."""
from dsl import T, U, L

SL = "Speaking & Listening"

# ---------------------------------------------------------------- English, ages 3-4 (conversational turn-taking)
T("y75_chat", L, SL, "Keeping a chat going: my turn, your turn", "3-4",
  "Start a chat and keep it going for many turns (DfE Development Matters 2021, 3 and 4 year olds: 'start a conversation with an adult or a friend and continue it for many turns'): turns go back and forth, one person at a time, so wait until the other person stops before you talk; a good turn is about the same thing the other person just said (staying on topic: 'I have a puppy!' 'What is your puppy called?', not 'I like trains'); a one-word answer ('Yes.') or a jump to something else stops the chat, while adding a bit more and asking a question back ('I like cake. Do you?') hands the turn back; to start a chat, go close, say hello and the person's name, then say or ask something about what they are doing (conversational turn-taking; serve and return).",
  ["Waits for the other person to stop before taking a turn, instead of talking over them",
   "Replies about the same thing the other person said",
   "Adds a bit more and asks a question back, so the chat keeps going for four or more turns",
   "Starts a chat by going close, saying hello and the person's name, and asking about what they are doing"],
  "At tea time, play 'keep the chat going' with {{name}}: say one thing about your day, then ask a question. Count the turns on your fingers together. When {{name}} answers with just 'yes', ask 'And what about you?' to show how to hand the turn back.",
  [], [("y29_two_words", "s", "Joining two words comes before taking full turns in a back-and-forth chat"),
       ("y65_i_me_you", "s", "Saying my turn and your turn, and I and you the right way round, comes before keeping a chat going turn by turn")])
U("y75_chat", "mt_mB7DVai-Uf", "s", "Keeping a short chat going turn by turn comes before listening and responding well in a group")
