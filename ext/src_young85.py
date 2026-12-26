"""Wave 85 (15 Dec 2026, ~6 AM run): two new young topics, Maths 4-6 and Personal & Social 6-7. The last five lessons
were 14-16, 8-9, 8-9, 3-4 (English) and 12-14 (Science), so this run builds two lessons for ages 2-11 in subjects other
than English and Science, and the overnight run noted that ages 5-7 were under-served. Every young v1 Maths, Learning
to Learn and Personal & Social topic without a lesson overlaps one that has a lesson (the ranker's young Maths queue is
all 8-10 and mostly skipped as overlaps), so these are ext topics in groups whose ext summaries exist (Counting &
Cardinality 4, Friendship & Cooperation 6). Checked against lesson titles, key ideas, kid text and labs on 15 Dec 2026:
- Moved, not changed: still the same number (conservation) (Maths, Counting & Cardinality 4-6): 'Which has more?'
  (3-4) compares two groups by looking, matching or counting and says in one sentence that spreading out does not
  change how many; 'Counting objects to 20' (5-6) has one lab step that keeps a total after a rearrange; 'One-to-one
  counting', 'Seeing 1, 2 or 3 at a glance' and 'Matching numerals 1 to 5' name conservation only as an adult note;
  'Capacity and volume' (5-6) says taller is not always more, about how much a container holds when full. No lesson
  teaches conservation itself, the NCETM early-years key idea 'knowing that the number does not change if things are
  rearranged (so long as none have been added or taken away)': a row spread out or pushed together, a pile, a tower
  or a ring of the same counters is still the same number, so there is no need to count again; only adding or taking
  away changes it; and the same rule holds when juice is poured into a tall thin glass or a ball of dough is rolled
  into a long snake (it could be poured or rolled back). NCETM lists unnecessary recounting after a rearrangement as a
  common error. Piaget and Szeminska (1941/1952) found most children conserve number in the standard task at about
  6-7; McGarrigle and Donaldson (1974, Cognition 3: 341-350; 80 children aged 4;2-6;3) found 50 of 80 conserved on
  every number and length task when a 'naughty teddy' messed up the row, against 13 of 80 when the adult did it, so
  4 to 6-year-olds can show it in friendly tasks. Piaget and Inhelder (1941/1974) put conservation of liquid and of
  amount of substance (clay) a little later, around 6-8.
- Is it fair? Equal shares, taking turns and what someone needs (Personal & Social, Friendship & Cooperation 6-7):
  'Sharing and taking turns' (3-4) is giving a friend a go with a toy (my turn, your turn); 'Dividing by sharing
  equally' (Maths 4-6) deals objects into equal groups; 'Rules and agreements exist' (5-7) says some rules keep things
  fair; 'Winning and losing well' (6-7) is about games. No lesson teaches what fair means and that it is not always
  the same for everyone: share equally when everyone wants the same thing and nobody needs more, then put an extra one
  aside, cut it or take turns with it instead of giving it to one person; take turns of the same length with a thing
  that cannot be split; give a needed thing (a plaster, a step, extra help) to the person who needs it, which is fair
  even though it is not the same; and say 'That's not fair, can we...?' calmly instead of grabbing. Fehr, Bernhard
  and Rockenbach 2008 (Nature 454: 1079-1083) found preference for equal splits grows sharply from 3 to 8; Shaw and
  Olson 2012 (Journal of Experimental Psychology: General 141(2): 382-395) found 6 to 8-year-olds would rather throw
  an extra resource away than give one person more; Rizzo, Elenbaas, Cooley and Killen 2016 (Developmental Psychology
  52(8): 1307-1317) found 6 to 8-year-olds, unlike 3 to 5-year-olds, share things people need by need and treats by
  equality or effort."""
from dsl import T, U, C, P

CC = "Counting & Cardinality"
FC = "Friendship & Cooperation"

# ---------------------------------------------------------------- Maths, ages 4-6 (conservation of number)
T("y85_conserve", C, CC, "Moved, not changed: still the same number (conservation)", "4-6",
  "Know that moving things does not change how many there are (conservation of number): a row of counters spread out, pushed together, piled up, built into a tower or put in a ring still has the same number, as long as none were added or taken away, so there is no need to count again; check by matching one to one or counting only when unsure; know that only adding or taking away changes the number; and see the same rule for amounts: juice poured into a tall thin glass or a wide bowl, or a ball of dough rolled into a long snake, is still the same amount, because it could be poured or rolled back (conservation; NCETM Early Years Cardinality and Counting; Piaget and Szeminska 1952; McGarrigle and Donaldson 1974).",
  ["Says two rows still have the same number after one is spread out or pushed together, without counting again",
   "Explains 'nothing was added and nothing was taken away, so it is the same'",
   "Spots that adding one or taking one away does change the number",
   "Says juice poured into a taller glass, or dough rolled into a long snake, is still the same amount"],
  "Put 5 buttons in a row in front of {{name}} and 5 in a row in front of you. Agree they are the same, then spread your row out and ask: 'Who has more now?' Let a teddy 'mess up' the rows and ask again. Ask 'How do you know?' and listen for 'Nothing was added or taken away.' Try it with juice poured into a tall thin glass at snack time.",
  [], [("ey_more_less", "h", "Comparing two groups by matching or counting comes before knowing that moving the things in a group does not change how many there are"),
       ("mt_WcfaSfVT33", "s", "Counting each thing once, so the last number says how many, comes before knowing that the count stays the same when the things are moved")])

# ---------------------------------------------------------------- Personal & Social, ages 6-7 (fairness)
T("y85_fair", C, FC, "Is it fair? Equal shares, taking turns and what someone needs", "6-7",
  "Know what fair means when sharing with others: when everyone wants the same thing and nobody needs more, share it equally, and if one is left over, put it aside, cut it up or take turns with it rather than give it to one person; take turns of the same length with a thing that cannot be split; give a thing someone needs (a plaster for a cut knee, a step to reach the sink, extra help) to the person who needs it, which is fair even though it is not the same for everyone; and when something is not fair, say so calmly and suggest a fix ('That's not fair. Can we take turns?') instead of grabbing or shouting (fairness: equality, turn-taking and need; Fehr, Bernhard and Rockenbach 2008; Shaw and Olson 2012; Rizzo et al. 2016).",
  ["Shares things out equally and deals with a left-over one by putting it aside, cutting it or taking turns",
   "Takes turns of the same length with something that cannot be shared out",
   "Explains why giving a plaster only to the child who is hurt is fair, even though it is not the same",
   "Says 'That's not fair. Can we...?' calmly and suggests a fix instead of grabbing"],
  "At snack time, let {{name}} share out the fruit for the family. If one is left over, ask: 'What is the fairest thing to do with it?' Later, when a sibling gets something {{name}} does not, like a plaster or help with a coat, ask: 'Is that fair? Why?' Talk about fair meaning everyone gets what they need, not always the same.",
  [], [("ey_sharing_turns", "h", "Sharing toys and taking turns with a friend comes before knowing when fair means equal shares, equal turns or giving to the person who needs it"),
       ("mt_LpSuPgL31x", "s", "Sharing things out into equal groups comes before deciding what is fair to do with one left over")])

# ---------------------------------------------------------------- foundation edge: the v1 topic that builds on it
U("y85_conserve", "mt_yqAL6O5i_v", "s", "Knowing that moving things does not change how many there are comes before counting to 20 and keeping the total when the objects are rearranged")
