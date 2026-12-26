"""Wave 89 (16 Dec 2026, ~6 AM run): two new young topics, English 3-4 and Personal & Social 6-7. The last six lessons
were 3-4, 9-10, 6-7, 13-14, 3-4 and 10-11; the midnight run named English and Personal & Social (then Learning to
Learn), and ages 5-7, as due next. Every unbuilt young v1 English and Personal & Social topic is skipped as an overlap.
Checked against lesson titles, key ideas, kid text and labs on 16 Dec 2026:
- Saying no in a sentence: not, don't and can't (English, Speaking & Listening 3-4): 'Putting two words together'
  (2-3) has two-word phrases; 'I, me, my and you' (3-4) and 'He, she and they' (3-4) are pronouns; 'Talking about what
  happened: went, not goed' (4-5) is the past tense; 'Opposites: hot and cold, up and down' (4-5) swaps a word for its
  opposite; 'Reading Contractions' (5-6, flagcontr) reads don't and can't as written words; 'The Prefix un-' (5-6) is
  un- on a word. No lesson teaches the spoken negative sentence a 3 or 4-year-old is still building: not goes after
  is, are or am ('The cat is not on the bed'), don't goes before a doing word ('I don't like peas'), can't says you
  are not able ('I can't reach'), so the early forms 'No I want it', 'I no like it' and 'Me not go' become 'I don't
  want it', 'I don't like it' and 'I am not going'; adding not turns a sentence into its opposite, so it no longer
  matches the picture; and no on its own answers a question ('Do you want peas?' 'No, I don't.'). Children first put
  no or not outside the sentence ('No go'), then inside it before the verb ('I no want'), then use don't and can't
  with a subject (Klima and Bellugi 1966, three stages of negation); early negatives mean nonexistence ('no juice'),
  rejection ('no bath') and denial ('not a truck') (Bloom 1970); and don't and can't are learnt first as whole
  chunks with I before the general not rule (Cameron-Faulkner, Lieven and Theakston 2007, Journal of Child Language
  34(2): 251-282). DfE Development Matters 2021, 3 and 4 year olds, Communication and Language: use longer
  sentences of four to six words; may still have problems with grammar.
- Taking a vote: one each, counted fairly (Personal & Social, Responsible Decision-Making 6-7): 'Is it fair? Equal
  shares, taking turns and what someone needs' (1273, 6-7) shares things and turns, never a group choice; 'Rules and
  agreements exist' (418, 5-7) says a class can agree rules and mentions a vote once; 'Pictograms and tally charts'
  (484) tallies favourite-fruit votes as a maths data task; 'Leadership Styles and Influence' (862, 13-14) and
  'Ethical frameworks' (1277) mention majority votes in passing; v1 'Voting and civic participation' (16-18) has no
  young root. No lesson teaches how a group can choose fairly by voting: everyone who is part of the choice gets
  one vote and only one, the votes are counted, and the choice with the most votes wins (a majority, more than half,
  when there are two choices); a secret vote, where nobody sees how you voted, lets you vote for what you really
  want instead of copying friends; a vote is for choices and wishes (which game, which name), not for facts, which
  you check; a tie needs a fair way to break it, such as voting again between the top two, and after the vote
  everyone goes along with the result even if their choice lost, and can try again next time. UK Parliament
  Education Service KS1 resources (voting, democracy); DfE 2014 'Promoting fundamental British values as part of
  SMSC in schools' (democracy); PSHE Association Programme of Study 2020, KS1 Living in the wider world (belonging
  to a group, making decisions together) and KS2 L6-L7 (rules, democracy and decision-making)."""
from dsl import T, U, L, C

SL = "Speaking & Listening"
RDM = "Responsible Decision-Making"

# ---------------------------------------------------------------- English, ages 3-4 (spoken negation: not, don't, can't)
T("y89_not_dont", L, SL, "Saying no in a sentence: not, don't and can't", "3-4",
  "Make a spoken sentence negative to say what is not so: put not after is, are or am ('The cat is not on the bed', 'I am not tired'); put don't before a doing word ('I don't like peas', 'We don't run inside'); say can't when you are not able ('I can't reach'); so the early forms 'No I want it', 'I no like it' and 'Me not go' become 'I don't want it', 'I don't like it' and 'I am not going'; notice that adding not makes a sentence mean the opposite, so it no longer fits the picture ('The dog is in the box' and 'The dog is not in the box'); and answer a yes-or-no question with no plus a short negative ('Do you want peas?' 'No, I don't.') (negation; negative sentence; not, don't, can't; Klima and Bellugi 1966; Bloom 1970; Cameron-Faulkner, Lieven and Theakston 2007; DfE Development Matters 2021).",
  ["Says a negative sentence with not after is or are ('The cat is not on the bed')",
   "Puts don't before a doing word instead of no ('I don't like it', not 'I no like it')",
   "Says can't to mean not able ('I can't reach')",
   "Picks the picture that matches a sentence with not, and says how not changes the meaning"],
  "When {{name}} says 'I no want it', say it back the right way as a reply, without stopping the chat: 'You don't want it? OK!' Play a silly picture game: point at a cup and say 'This is not a cup!' and let {{name}} catch you. Ask yes-or-no questions at teatime and enjoy 'No, I don't!' answers.",
  [], [("y29_two_words", "h", "Putting two words together, like no juice or more milk, comes before putting not, don't and can't inside a whole sentence"),
       ("y65_i_me_you", "s", "Saying I before the doing word comes before saying I don't and I can't the right way round")])

# ---------------------------------------------------------------- Personal & Social, ages 6-7 (voting as a fair group choice)
T("y89_vote", C, RDM, "Taking a vote: one each, counted fairly", "6-7",
  "Know how a group can make a fair choice by voting: everyone who is part of the choice gets one vote and only one; the votes are counted (a tally helps), and the choice with the most votes wins, which with two choices means more than half (a majority); a secret vote, where nobody sees how you vote, lets you vote for what you really want instead of copying friends or giving in to the loudest voice; a vote is for choices and wishes (which game, which name for the class fish), not for facts, which you check instead; a tie needs a fair way to break it, such as voting again between the top two; and after the vote everyone goes along with the result, even if their choice lost, and can ask again another time (voting, majority, secret vote, democracy; UK Parliament Education Service; DfE 2014 fundamental British values; PSHE Association Programme of Study 2020).",
  ["Says each person gets one vote, and spots when someone votes twice or a vote is not counted",
   "Counts votes with a tally and says which choice won and by how many",
   "Explains why a secret vote helps people vote for what they really want",
   "Says that facts are checked, not voted on, and accepts a result when their choice lost"],
  "Next time the family can't agree on a film or a game, hold a vote with {{name}}: one vote each, on paper folded so nobody sees, then count them together with tally marks. If {{name}}'s choice loses, talk about how it feels and when they can choose next. Ask a silly question too: 'Shall we vote on whether it is raining?' and talk about why you would just look out of the window.",
  [], [("y85_fair", "s", "Knowing what is fair when sharing and taking turns comes before choosing fairly as a group with one vote each"),
       ("mt_rkrG2w7WXI", "s", "Knowing that a group can agree rules together comes before making a group choice by voting and going along with the result"),
       ("mt_c29FaCTNsx", "s", "Making a tally chart comes before counting votes with tally marks to find the winning choice")])

# ---------------------------------------------------------------- foundation edge: the v1 topic that builds on the 3-4 topic
U("y89_not_dont", "mt_t1JXeNgKcu", "s", "Saying don't and can't in talk comes before reading the written contractions don't and can't and the words they stand for")
