"""Wave 71 (11 Dec 2026): one new young Personal & Social topic aged 4-5, because the last six lessons were Maths
9-11, Science 11-12, Personal & Social 3-4, Learning to Learn 6-7, Maths 14-16 and Science 10-11 (this run's first
lesson), so English and Personal & Social were next by rotation with ages 2-5 due. Every young v1 and ext Personal &
Social and English topic without a lesson overlaps a built one, so the new topic is an ext topic in Responsible
Decision-Making at age 4 (ext summary exists).
Checked against lesson titles, key ideas, kid text and labs on 11 Dec 2026:
- Stop and ask before you tap: pop-ups, buying and messages (Personal & Social 4-5): when something new appears
  on a tablet or phone, such as a picture that pops up, a sign saying 'You won a prize! Tap here', a button to buy
  coins or gems, a new game to get, or a message from someone you do not know, stop and ask a grown-up before you
  tap; game coins and gems can cost real money from a grown-up's card; only talk online to people you know, with a
  grown-up there; your name, where you live, your birthday and your school are about you, so you do not tell them
  online; if you see something scary or upsetting, stop, turn the screen over or close it, and tell a grown-up, and
  you will not be in trouble. Childnet, The Adventures of Smartie the Penguin (3-7 year olds; EYFS stories cover
  upsetting content, being asked for personal information and adverts; the song 'Before you tap and click, you need
  to stop and think, and tell someone'); UKCIS, Education for a Connected World (2020 edition), early years to age 7:
  'I can give examples of when I should ask permission to do something online', 'I can use the internet with adult
  support to communicate with people I know', 'I can identify some simple examples of my personal information (e.g.
  name, address, birthday, age, location)'; DfE Relationships Education (2019), Online relationships and Being safe.
  'Screen time: knowing when to switch off' (4-5) is about how long and when to use screens; 'Telling a grown-up when
  something feels wrong' (4-5) is trusted grown-ups in general; 'Good surprises and worry secrets' is secrets;
  'Basic digital citizenship' (7-9) is passwords, kindness, block and report. No lesson teaches a young child which
  things on a screen to stop and ask about before tapping, that game gems can cost real money, or what to do when
  something upsetting appears."""
from dsl import T, U, C

RDM = "Responsible Decision-Making"

# ---------------------------------------------------------------- Personal & Social, ages 4-5 (stop and ask before you tap)
T("y71_ask_tap", C, RDM, "Stop and ask before you tap: pop-ups, buying and messages", "4-5",
  "Know what to do when something new appears on a tablet, phone or computer: a picture or sign that pops up (such as 'You won a prize! Tap here'), a button to buy coins or gems, a new game to get, or a message or call from someone you do not know all mean stop and ask a grown-up before you tap; know that coins and gems in a game can cost real money from a grown-up's card; only talk online to people you know, with a grown-up there; keep your name, where you live, your birthday and your school off the screen unless a grown-up says yes; and if something scary or upsetting appears, stop, turn the screen over or close it, and tell a grown-up, knowing you will not be in trouble (Childnet, The Adventures of Smartie the Penguin: 'Before you tap and click, you need to stop and think, and tell someone'; UKCIS, Education for a Connected World 2020, early years to age 7).",
  ["Stops and asks a grown-up before tapping a pop-up, a buy button or a message from someone they do not know",
   "Says that coins and gems in a game can cost real money",
   "Turns the screen over or closes it and tells a grown-up when something is scary or upsetting",
   "Says that they will not be in trouble for telling"],
  "Next time {{name}} plays a game on a tablet, ask: 'If a sign popped up saying you won a prize, what would you do?' Agree together: stop, and come and ask.",
  [], [("ey_tell_grownup", "h", "Telling a trusted grown-up when something feels wrong is the step this topic uses for things on a screen"),
       ("y23_screen_time", "s", "Asking a grown-up before using a tablet comes before knowing what to ask about while using it")])
U("y71_ask_tap", "mt_zIzJGkaj0Q", "s", "Basic digital citizenship, with block and report and keeping personal information private, builds on stopping and asking a grown-up before tapping")
