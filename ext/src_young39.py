"""Wave 39 (2 Dec 2026): one new young English topic, because the last six lessons were Learning to Learn 6-7, Maths 4-5,
Personal & Social 6-7, English 4-5, Science 5-6 and Maths 16-18, so young English was due, and the ranker holds no
English topic for ages 2-11 without a lesson. It fills a gap, checked against lesson titles, key ideas, kid text and labs
on 2 Dec 2026:
- Writing a list: one thing on each line (English, Writing Composition 4-5): a list as a form of writing with its own
  features: a heading that says what the list is for ('Picnic'), one thing on each line, each line starting at the same
  left edge, short naming words rather than sentences (no full stops), any order unless the job needs one (unlike
  instructions), ticking things off as they are done or found, and adding to it. 'Giving meaning to marks' (3-4) only
  names a pretend shopping list as one job writing can do; 'Writing labels and captions' (4-5) writes one word next to a
  thing in a picture; 'Writing a card' (4-5) is To, a message and From; 'Giving clear instructions' (4-5) is spoken steps
  in an order that matters; 'Commas in lists' (6-7) is a list inside a sentence. No lesson has the child plan and write
  a list for a job, lay it out one item per line under a heading, or use it to remember and check things off.
  National Literacy Strategy Framework for Teaching (DfEE 1998), Year 1 Term 1 non-fiction range 'signs, labels,
  captions, lists, instructions' and writing composition T15 'to make simple lists for planning, reminding, etc.';
  Reception: 'use writing to communicate in a variety of ways ... e.g. recounting their own experiences, lists, signs'.
  Developing Early Writing (DfEE 2001): by the end of Reception children 'attempt writing for different purposes, using
  features of different forms such as lists, stories and instructions'."""
from dsl import T, U, C, P

WC = "Writing Composition"

# ---------------------------------------------------------------- English, ages 4-5 (Reception / Year 1 writing)
T("y39_list", P, WC, "Writing a list: one thing on each line", "4-5",
  "Write a list for a job, such as packing for a picnic or remembering what to buy: write a heading at the top that says what the list is for ('Picnic' or 'Shop'); write one thing on each line, each starting at the same edge on the left, so the eye can run down it; use short naming words ('apple', 'hat'), not whole sentences, so a list needs no full stops; say each word slowly and write a letter for each sound; know that a list can be in any order unless the job needs one, unlike instructions, where order matters; read it back from the top; and tick or cross off each thing when it is packed or found, adding a new line when something is missed",
  ["Writes a heading that says what the list is for",
   "Writes one thing on each line, starting at the same edge",
   "Uses short naming words, not sentences, and sounds them out",
   "Ticks things off the list as they are found or packed"],
  "Before a trip to the shop or the park, ask {{name}} to write the list: a heading at the top, then one thing on each line. Take it with you and let them tick each thing off.",
  [], [("y13_labels", "h", "A list is a column of label words: each line names one thing, sounded out the same way"),
       ("y8_mark_making", "s", "A list is writing with a job: it helps you remember")])

# ---------------------------------------------------------------- foundation edge: a v1 topic that builds on it
U("y39_list", "mt_ntqNLHsj5n", "s", "Writing a list with one thing on each line comes before writing a list inside a sentence, with commas between the things")
