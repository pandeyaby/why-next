"""Wave 83 (14 Dec 2026, ~6 PM run): two new topics aged 2-11. The last three lessons were Science 5-7 (eye
position), Maths 7-9 (Venn and Carroll diagrams) and Maths 14-16 (Loci), so both lessons this run had to be aged
2-11, and Learning to Learn and Personal & Social were next by rotation (the last ones were 'Stuck? Take a break'
and 'Saying hello and goodbye' on 13 Dec). Every young v1 Learning to Learn and Personal & Social topic without a
lesson is skipped as an overlap, so both are ext topics in domains whose ext summaries exist or are added here.
Checked against lesson titles, key ideas, kid text and labs on 14 Dec 2026:
- Frozen ponds and lakes: stay off the ice (P&S 8-9): 'Water safety with a grown-up' (6-7, flagwatersafe) is swimming
  with a watching grown-up, flags at the beach and float to live; 'Calling 999 or getting a grown-up' (8-10) is what
  to say on the phone; 'Ice & Snow' (5-7, flagberg) and 'Melting and freezing' (4-5) are the science of ice;
  'Fire safety', 'Railways and level crossings' and 'Playing safely at the playground' are other hazards. No lesson
  teaches winter ice: that ice on ponds, lakes, canals and rivers can crack at any time and is thinnest near reeds,
  plants, trees, pipes and the edges, where you cannot see it; that you never walk on it, stamp on it, throw things
  onto it or fetch a ball from it; that you never follow a dog onto it (call it to a low bank instead, since dogs
  nearly always get out); and that when a person falls in you stay off the ice, shout and call 999, tell them to
  keep still and slide or throw them something that floats. RLSS UK 'Water safety near frozen water' (updated Nov
  2026) and winter water safety leaflets; London Fire Brigade 'Winter water safety'; Canadian Red Cross ice
  thickness guidance (at least 15 cm of clear ice for one person walking); PSHE Association Programme of Study KS2
  (H37-H38 personal safety, hazards and emergencies); NC 2013 PE KS2 safe self-rescue in water.
- Your brain changes when you practise (neuroplasticity) (Learning to Learn 8-9): 'Getting better with practice'
  (4-5) says practice makes a task easier, without saying why; 'Practise the part I find hard' (10-11) is choosing
  what to practise; 'Sleep helps learning' (8-9) is sleep; 'Why learning styles is a myth' (10-11) is one myth;
  'Personal Growth Over Time' (10-11) is looking back at how you changed; 'The Nervous System' and 'Brain Science of
  Emotions' are biology. No lesson teaches what practice does in the brain: neurons pass signals through
  connections, practice strengthens the connections you use, connections you stop using weaken, a review brings
  them back, effort works best with a good strategy, and common neuromyths (10% of the brain, born unable to learn).
  Draganski et al. 2004 (Nature 427: 311-312, jugglers' grey matter grew over 3 months and shrank back after 3
  months off); Maguire et al. 2000 (PNAS 97: 4398-4403, London taxi drivers); Howard-Jones 2014 (Nature Reviews
  Neuroscience 15: 817-824, neuromyths); Blackwell, Trzesniewski and Dweck 2007 (Child Development 78: 246-263);
  Sisk et al. 2018 and Yeager et al. 2019 (small average mindset effects)."""
from dsl import T, U, P, C

RDM = "Responsible Decision-Making"
LL = "Learning to Learn"

# ---------------------------------------------------------------- Personal & Social, ages 8-9 (ice safety)
T("y83_ice", P, RDM, "Frozen ponds and lakes: stay off the ice", "8-9",
  "Stay safe near frozen water in winter: never walk, slide or stamp on the ice on a pond, lake, canal or river, because in the UK it is very rarely thick enough to hold a person (safety groups say at least 15 cm of clear ice for one person) and it can crack at any time; ice is thinnest where you cannot see it, near reeds and plants, trees, pipes and drains, bridges and the edges, and snow on top hides cracks; keep back from slippery banks and keep dogs on a lead; never throw sticks or toys onto the ice and never go out for a ball; if a dog goes through the ice, do not follow it, call it to a low part of the bank and shout for a grown-up, because dogs nearly always get out; if a person falls through, stay off the ice, shout for help and call 999, tell them to keep still and hold on, and slide or throw them something that floats, such as a football or a plastic bottle, or reach with a long stick or scarf only while lying down on the bank (RLSS UK, 'Water safety near frozen water', updated 2026; London Fire Brigade, 'Winter water safety'; Canadian Red Cross ice thickness guidance; PSHE Association KS2 H37-H38).",
  ["Says that ice on a pond, lake, canal or river is never safe to walk on, even if it looks thick",
   "Names places where ice is thinnest: near reeds and plants, trees, pipes, bridges and the edges",
   "Leaves a ball or toy on the ice and tells a grown-up instead of going to get it",
   "Says not to follow a dog onto the ice, but to call it to a low part of the bank",
   "Gives the steps if someone falls through: stay off the ice, shout and call 999, tell them to keep still, slide them something that floats"],
  "On a winter walk past a frozen pond with {{name}}, stop at a safe spot back from the edge and ask: 'Where do you think the ice is thinnest? What would you do if a ball rolled onto it? If someone fell in?' Practise the answer together: stay off, shout, call 999, slide something that floats.",
  [], [("y11_water", "h", "Knowing to go near water only with a trusted grown-up comes before knowing to stay off the ice on frozen ponds and lakes"),
       ("ey_melting", "s", "Knowing that ice is frozen water that melts and cracks as it warms comes before knowing why pond ice can be too thin to stand on")])

# ---------------------------------------------------------------- Learning to Learn, ages 8-9 (neuroplasticity)
T("y83_brain", C, LL, "Your brain changes when you practise (neuroplasticity)", "8-9",
  "Know what practice does in the brain: the brain has about 86 billion nerve cells (neurons) that pass signals to each other through connections; each time you practise something, the connections you use get stronger and the signal passes more easily, so the skill gets faster and more accurate; this is called neuroplasticity, and it carries on at every age, not just in childhood (London taxi drivers who learned the city's streets had a larger memory area, the hippocampus, than other drivers); connections you stop using get weaker (jugglers' brain scans showed growth after three months of practice and some shrinking back after three months off), and a short review brings them back; effort works best with a good strategy, such as testing yourself and fixing mistakes, so when you are stuck, change the strategy, not just the number of hours; saying 'I can't do it yet' fits how brains work, but believing it is not enough without practice; and spot neuromyths, such as 'we only use 10% of our brain' or 'some people's brains cannot learn maths' (Draganski et al. 2004, Nature; Maguire et al. 2000, PNAS; Howard-Jones 2014, Nature Reviews Neuroscience; Blackwell, Trzesniewski and Dweck 2007).",
  ["Says that practising makes the connections between neurons that the skill uses stronger",
   "Says that connections you stop using get weaker and that a short review brings them back",
   "Explains that effort works best with a good strategy, and changes strategy when stuck",
   "Tells neuromyths (we use 10% of our brain, some brains cannot learn) from facts about how brains change"],
  "When {{name}} says 'I can't do this', add the word 'yet' together and ask: 'What could we practise, and which way of practising helps most?' Then look back after a week of short practice and talk about what got easier, and why.",
  [], [("ey_practice", "h", "Knowing that practice makes a task easier comes before learning what changes in the brain when you practise"),
       ("y11_sleep_learn", "s", "Knowing that sleep helps the brain store what you practised comes alongside knowing that practice strengthens connections between neurons")])

# No foundation edges: ext/build.py only allows them from topics that start at age 4 or below.
