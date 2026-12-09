"""Wave 65 (9 Dec 2026): one new young English topic aged 3-4, because the last six lessons were Learning to Learn
9-10, Science 9-11, English 7-8, Personal & Social 6-7, Maths 8-9 and Science 4-6, so English was next by rotation and
ages 2-4 were due. Every young v1 and ext English topic without a lesson overlaps one that has a lesson (the v1
'Pronouns', 6-7, was skipped as a near-duplicate of 'Pronouns for clarity'), so this fills a gap. Checked against lesson
titles, key ideas and kid text on 9 Dec 2026:
- I, me, my and you: words for who is talking (English, Speaking & Listening 3-4): 'Putting two words together' (2-3)
  joins two words, 'Talking about what happened' (4-5) is the past tense, 'Capitals for Names, Days and I' (5-7) is
  writing I with a capital, and 'Pronouns for clarity' (7-9) swaps a noun for he, she, it or they in writing and
  covers -self words. No lesson teaches the spoken personal pronouns a young child is still sorting out: saying I
  instead of their own name ('I want a drink', not 'Ava want a drink'), I for the one doing and me for the one it
  happens to ('I can jump', 'Help me', not 'Me want it'), my for what is mine and your for what belongs to the person
  you talk to, and that these words shift with the speaker: when Mum says 'I', she means Mum, and when she asks
  'Do you want milk?', the child answers 'Yes, I do', not 'Yes, you do'. Me-for-I case errors ('me do it') are
  documented in typical development to about age 4 (Rispoli 1998, JSLHR 41; Rispoli 2005); pronoun reversal (copying
  'you' for self) is documented in young typical children (Chiat 1982, Journal of Child Language 9; Evans and Demuth
  2012, First Language 32). DfE Development Matters 2021, 3 and 4 year olds, Communication and Language ('use longer
  sentences of four to six words'; may still have problems with grammar) and Reception ('use new vocabulary in
  different contexts'); EYFS ELG Speaking ('express their ideas and feelings ... making use of ... tenses ... ')."""
from dsl import T, U, L

SL = "Speaking & Listening"

# ---------------------------------------------------------------- English, ages 3-4 (personal pronouns in talk)
T("y65_i_me_you", L, SL, "I, me, my and you: words for who is talking", "3-4",
  "Use the spoken personal pronouns for yourself and the person you are talking to: say I instead of your own name ('I want a drink', not 'Ava want a drink'); I is the one doing something and comes before the doing word ('I can jump'), while me is the one it happens to and comes after it ('Help me', 'Look at me'), so 'Me want it' becomes 'I want it'; my means it belongs to me and your means it belongs to the person I am talking to; and these words change with the speaker, so when Mum says 'I' she means Mum, and when she asks 'Do you want milk?' the answer is 'Yes, I do', not 'Yes, you do' (personal pronouns: first person I, me, my; second person you, your; DfE Development Matters 2021, 3 and 4 year olds, Communication and Language).",
  ["Says 'I want ...' about themselves instead of using their own name",
   "Chooses I before a doing word and me after it ('I can hop', 'Give it to me')",
   "Says 'my hat' about their own hat after a grown-up has called it 'your hat'",
   "Answers 'Do you want ...?' with 'Yes, I do' rather than 'Yes, you do'"],
  "Play 'my turn, your turn' with {{name}} using a ball or teddy: 'My turn! ... Now it is your turn.' When {{name}} says 'Me want it', just say it back the right way: 'Oh, I want it!' Ask 'Do you want the red cup?' and wait for 'Yes, I do.'",
  [], [("y29_two_words", "s", "Joining two words comes before saying whole short sentences that start with I")])
U("y65_i_me_you", "mt_uM6q_KBWKy", "s", "Saying I about yourself comes before learning to write the word I with a capital letter")
