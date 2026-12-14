"""Wave 80 (13 Dec 2026, ~5:53 PM run): one new young Personal & Social Development topic. The last three lessons
were English 14-16, Science 4-6 and Learning to Learn 9-10, and this run's other lesson is Maths 12-14 (v1 'Powers
of Ten Notation', standard form), so this one had to be aged 2-11, with ages 2-3 due and Personal & Social next by
rotation (the last P&S lesson was 'Is it an advert?' on 12 Dec). Every young v1 P&S topic without a lesson is
skipped as an overlap (Happy, sad, angry and scared; Feelings in my body; Calming down with big breaths; Noticing
when someone is upset; Trying again after a tumble), so this is an ext topic in a domain whose ext summary exists
(Friendship & Cooperation 2). Checked against lesson titles, key ideas, kid text and labs on 13 Dec 2026:
- Saying hello and goodbye: wave, smile and say their name (P&S 2-3): 'Saying please and thank you' (2-3,
  flagplease) is asking and thanking; 'Saying goodbye at nursery: my grown-up comes back' (3-4) is coping with
  separation at drop-off; 'Personal space' (4-5) is the bubble and asking before a hug; 'Playing alongside and
  together' (2-3) and 'Asking to join in' (4-5) are getting into play; 'Keeping a chat going' (3-4) is taking turns
  in talk. No lesson teaches greeting: hello when someone comes and goodbye when someone goes, that a wave or a
  smile is a hello too (for a shy child), greeting back when someone says hello, using the person's name, and
  choosing a wave or a high five when someone does not want a hug. Development Matters (DfE 2023), Communication
  and Language, birth to three: 'Use gestures like waving and pointing to communicate'; 'Understand frequently
  used words such as all gone, no and bye-bye'; PSED birth to three: 'Develop friendships with other children';
  3 and 4-year-olds: 'Show more confidence in new social situations'. CDC 'Learn the Signs. Act Early.' (2022
  milestones, updated 2023): most babies wave bye-bye by 12 months; by age 3 most children notice other children
  and join them to play, and say their first name when asked. NSPCC 'Talk PANTS': always remember your body belongs
  to you, no means no, which is why a hug is only when both want one."""
from dsl import T, U, P

FC = "Friendship & Cooperation"

# ---------------------------------------------------------------- Personal & Social, ages 2-3 (greetings)
T("y80_hello", P, FC, "Saying hello and goodbye: wave, smile and say their name", "2-3",
  "Greet people: say hello (or hi) when someone comes and goodbye (or bye-bye) when someone goes; know that a wave or a smile is a hello too, so a shy child can still greet; look at the person and say hello back when someone greets them, even in the middle of a game; use the person's name ('Hi, Sam!'); and choose a wave, a smile or a high five when someone does not want a hug, because a hug is only for when both people want one",
  ["Says or waves hello when a familiar person arrives and goodbye when they leave",
   "Waves or smiles back when greeted, even when feeling shy",
   "Looks up and greets back when another child says hello during play",
   "Uses a friend's name in a greeting, such as 'Hi, Sam!'",
   "Chooses a wave or a high five instead of a hug when someone says no hugs"],
  "When a friend or grandparent comes to the door, give {{name}} a choice: 'Would you like to wave, say hi, or give a high five?' When they leave, ask {{name}} to say 'Bye, Nana!' with their name. A wave counts on shy days.",
  [], [("ey_play_together", "s", "Playing next to other children and starting to play together comes before greeting them by name when they arrive"),
       ("y8_please_thanks", "s", "Saying please and thank you comes alongside saying hello and goodbye: both are kind words for other people")])

# ---------------------------------------------------------------- foundation edge: the v1 topic that builds on it
U("y80_hello", "mt_HBcvu0UxYe", "s", "Greeting other children by name and greeting back when they say hello comes before knowing what makes someone a good friend")
