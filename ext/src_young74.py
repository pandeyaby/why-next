"""Wave 74 (11 Dec 2026): one new Personal & Social topic aged 8-9. The ~6 PM run built Maths 12-14 ('Circles:
circumference and area') for the older slot, so the second lesson had to be aged 2-11, and Personal & Social was
next by rotation. Every young v1 Personal & Social topic without a lesson is skipped as an overlap and the ranker
holds no young English or Personal & Social topic, so this is an ext topic in a domain whose ext summary exists
(Responsible Decision-Making 8). Checked against lesson titles, key ideas, kid text and labs on 11 Dec 2026:
- Strong passwords: three random words (Personal & Social 8-9): a password is the key to an account, and guessing
  programs try the most common passwords first (123456, password, qwerty: NCSC 2019 analysis of breached accounts,
  where 123456 appeared about 23 million times), then names, pets, birthdays and teams that people can find out,
  and they also try common swaps such as @ for a and 0 for o (P@ssw0rd), so swaps do not make a weak password
  strong; three random words joined together (NCSC 'Three random words', 2021, e.g. 'CupFishBiro') are long, hard
  to guess and easy to remember, because each extra random word multiplies the number of possible passwords (with
  1,000 words to choose from, 1 word gives 1,000 possibilities and 3 words give 1,000,000,000); keep passwords
  secret from everyone except a parent or carer, never type them in reply to a message that says it is from the
  game team, and use a different password for important accounts such as email, so one leaked password does not
  open the others (NCSC Cyber Aware; UKCIS Education for a Connected World 2020, Privacy and security, ages 7-11).
  'Basic digital citizenship' (7-9) says a password is private but not how to make a strong one; 'Stop and ask
  before you tap' (4-5) is pop-ups, buying and messages; 'Healthy and unhealthy relationships' names a partner who
  demands passwords as control. No lesson teaches how passwords are guessed, why three random words are strong,
  why swaps do not help or why each account needs its own password."""
from dsl import T, C

RDM = "Responsible Decision-Making"

# ---------------------------------------------------------------- Personal & Social, ages 8-9 (strong passwords)
T("y74_passwords", C, RDM, "Strong passwords: three random words", "8-9",
  "Make and keep a strong password: guessing programs try the most common passwords first (123456, password, qwerty), then names, pets, birthdays and favourite teams that other people can find out, and they also try common swaps like @ for a and 0 for o, so P@ssw0rd is as weak as password; three random words joined together (NCSC 'Three random words', for example CupFishBiro) are long, hard to guess and easy to remember, because each extra random word multiplies the number of possible passwords (with 1,000 words to choose from, 3 random words give 1,000,000,000 possibilities); keep a password secret from everyone except a parent or carer, even a best friend, and never type it in reply to a message that says it is from the game team; use a different password for important accounts such as email, so one leaked password does not open the others (NCSC Cyber Aware; UKCIS Education for a Connected World 2020, Privacy and security, ages 7-11).",
  ["Says why 123456, a pet's name or a birthday is easy to guess",
   "Explains that swapping letters for symbols (P@ssw0rd) does not make a weak password strong",
   "Makes a password from three random words that are not about them",
   "Says who can know their password and why important accounts each need a different one"],
  "Make up a pretend password with {{name}} from three random words: open a book at three random pages and take one word from each. Then ask: 'Who is allowed to know your real password?'",
  [], [("mt_zIzJGkaj0Q", "h", "Knowing that a password is private information comes before learning how to make one that is hard to guess"),
       ("y71_ask_tap", "s", "Stopping to ask before typing anything into a pop-up or message comes before never typing a password in reply to one")])
