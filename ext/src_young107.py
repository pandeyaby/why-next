"""Wave 107 (30 Dec 2026): one new topic, Personal & Social (ages 3-4): what a friend can see depends on where the friend
is and what stands between the friend and the thing.
Personal & Social and Science were the oldest subjects in the last five lessons; the last seven lessons had none for
ages 2-4 (starting at 2 or 3). Every young v1 Personal & Social topic without a lesson is skipped as an overlap.
Checked against lesson titles, key ideas, kid text and labs on 30 Dec 2026:
- What can my friend see? (Personal & Social 3-4): 'See-through or not? Look through it' (1306, flagseethru, 3-4) tests
  which materials the child can see through; 'Looking from above: bird's-eye view' (1096, flagbirdseye, 4-5) shows how
  shapes look different from the side and from above; 'Sharing a book with a grown-up' (1048, flagsharebook, 2-3)
  teaches how to hold a book and turn its pages; 'Seeing Someone Else's Point of View' (258, flagpov, 7-9) asks how
  another person feels and what they know; 'Light, dark and shadows' (343, flagshadow, 3-4) is about blocking light.
  None has two friends see one toy from different places, or asks the child to make it visible to a particular friend.
  North Star pillars 1, 2 and 3.
  DfE Development Matters 2021, Personal, Social and Emotional Development, 3 and 4-year-olds: Building Relationships
  (play with one or more other children, extending and elaborating play ideas) and Self-Regulation (understand gradually
  how others might be feeling); EYFS early learning goal, Building Relationships: show sensitivity to others' needs.
"""
from dsl import T, U, C

ES = "Empathy & Social Awareness"

T("y107_friendsees", C, ES, "What can my friend see? Help them see it too", "3-4",
  "Just because I can see a toy does not mean my friend can see it. A friend can see the toy when nothing is between the friend's eyes and the toy. The same box can hide the toy from one friend and not from another. Moving the box off the friend's line of sight lets that friend see the toy. In shared play, find out what your friend can see by checking, and ask 'Can you see it?' (line of sight, between, hide, show, see, view, perspective-taking; DfE Development Matters 2021 Personal, Social and Emotional Development 3-4, Building Relationships; EYFS early learning goal: show sensitivity to others' needs).",
  ["Tells which friend can see a toy and which friend cannot",
   "Moves a box so that a friend can see the toy",
   "Checks a claim that everyone can see what the child can see",
   "Asks a friend whether they can see"],
  "Sit {{name}} and a teddy on opposite sides of a toy. Put a big box between the teddy and the toy. Ask {{name}}: 'Can you see the toy? Can Teddy see it?' Then move seats and try again.",
  [], [("ey_play_together", "s", "Playing together with a friend comes before making sure that friend can see what you are showing them")])
U("y107_friendsees", "mt_9NQEiYLQA3", "s", "Checking what a friend can see comes before thinking about what another person feels and knows")
