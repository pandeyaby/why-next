"""Wave 69 (10 Dec 2026): one new young Personal & Social topic aged 3-4, because the last lessons were Science 15-17,
English 8-9, Maths 9-11 and Science 11-12 (this run's first lesson), so Personal & Social and Learning to Learn were
next by rotation with ages 2-5 due. Every young v1 Personal & Social and Learning to Learn topic without a lesson
overlaps a built one, so the new topic is an ext topic in Empathy & Social Awareness at age 3 (ext summary exists).
Checked against lesson titles, key ideas, kid text and labs on 10 Dec 2026:
- People who help us: who does which job? (Personal & Social 3-4): many grown-ups have jobs that help us; a doctor
  helps when we are ill or hurt, a firefighter puts out fires and rescues people, a police officer helps keep people
  safe, a vet looks after poorly animals, a librarian helps us find and borrow books, and a postal worker brings our
  letters and parcels; we can tell some helpers by their uniform, their tools (hose, stethoscope) and the place they
  work (fire station, vet's, library); a poorly pet goes to the vet, not the doctor; anyone can learn to do any of
  these jobs, so a woman can be a firefighter and a man can be a nurse; we say thank you to the people who help us.
  DfE Development Matters (2021, updated 2023), Understanding the World, 3 and 4-year-olds: 'show interest in different
  occupations', with the guidance to meet people from a range of occupations and 'challenge gender and other
  stereotypes'; Education and Employers 'Redraw the Balance' (2016): of 66 drawings of a firefighter, a surgeon and a
  fighter pilot by children aged 5 to 7, 61 were men. 'Calling 999 or getting a grown-up' (8-10) is what to do in an
  emergency and which service to ask for; 'If I get lost: stop, stay and ask a safe helper' (4-5) is staying put and
  choosing a safe adult; 'Visiting the doctor or dentist' (4-5) is what happens at a check-up; 'All about me and my
  family' (2-3) is one's own family. No lesson teaches which community helper does which everyday job, how to tell
  them by tools and workplace, or that any job is open to anyone."""
from dsl import T, C, U

ESA = "Empathy & Social Awareness"

# ---------------------------------------------------------------- Personal & Social, ages 3-4 (people who help us)
T("y69_helpers", C, ESA, "People who help us: who does which job?", "3-4",
  "Know some of the people whose jobs help us and what each one does: a doctor helps when we are ill or hurt, a firefighter puts out fires and rescues people, a police officer helps keep people safe and helps if we are lost, a vet looks after poorly animals, a librarian helps us find and borrow books, and a postal worker brings letters and parcels; tell some helpers by their uniform, the tools they use (a hose, a stethoscope, a bag of letters) and the place they work (fire station, hospital, police station, vet's, library, post office); choose the right helper for a problem (a poorly pet goes to the vet, not the doctor); know that anyone can learn to do any of these jobs, so a woman can be a firefighter and a man can be a nurse; and say thank you to the people who help us (DfE Development Matters 2021, Understanding the World, 3 and 4-year-olds: 'show interest in different occupations', challenging gender and other stereotypes; Education and Employers, Redraw the Balance 2016).",
  ["Names at least four helpers and says what each one does",
   "Matches a problem to the helper who can help, such as a poorly cat to the vet",
   "Says that a woman can be a firefighter and a man can be a nurse: anyone can do these jobs",
   "Uses a tool or a place as a clue to who the helper is"],
  "When you pass a fire station, a library or a vet's with {{name}}, ask: 'Who works here? What do they do to help us?'",
  [], [("ey_all_about_me", "s", "Knowing the people in my own family comes before knowing the people who help us in the community"),
       ("y8_please_thanks", "s", "Saying please and thank you is how we thank the people who help us")])
U("y69_helpers", "mt_q3vRl4dddK", "s", "Everyday safety awareness, including knowing who can help, builds on knowing the people whose jobs help us, such as police officers, firefighters and doctors")
