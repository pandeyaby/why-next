"""Wave 90 (16 Dec 2026, ~6 PM run): one new young Learning to Learn topic, ages 4-5. The last six lessons were 3-4,
6-7, 10-11, 11-12 and (this run) 14-16; the noon run named English, Personal & Social and Learning to Learn, and ages
2-4 and 5-7, as due next. Learning to Learn has the fewest flagship lessons at ages 2-4 (17) of any subject, and every
unbuilt young v1 English, Personal & Social and Learning to Learn topic is skipped as an overlap.
Checked against lesson titles, key ideas, kid text and labs on 16 Dec 2026:
- Finding the same link: bird and nest, dog and kennel (Learning to Learn 4-5): 'Same and different: comparing two
  things' (y25, 4-5) compares the features of two things (both / but); 'Sorting by colour, size and shape' (3-4) groups
  by one feature; 'Spotting Patterns' (7-8) continues a repeating rule; 'Connecting New & Old Ideas' (7-8, flaglink)
  links a new idea to an old one with 'this is like ..., because ...'; 'Transferring Skills' (8-9) reuses a method in a
  new problem. No lesson teaches a young child to reason by analogy with pictures: find the link between two things
  (a bird lives in a nest), say it as a sentence, then find the thing that has the same link with a new thing (a dog
  lives in a kennel), rather than the thing that just goes with it (a bone) or looks like it (another dog); test each
  choice by saying the link sentence with it ('A dog lives in a bone? No!'); the same works for links like eats, goes
  on, melts into and grows into ('ice melts into water, a snowman melts into a puddle'); and build new pairs that share
  one link. Goswami and Brown (1990, Cognition 36: 207-226): 4- and 5-year-olds solve picture analogies such as bird :
  nest :: dog : doghouse and prefer the analogy over a thematic associate (bone); Goswami and Brown (1989, Cognition 35:
  69-95): young children solve causal analogies (chocolate : melted chocolate :: snowman : melted snowman); Rattermann
  and Gentner (1998) and Richland, Morrison and Holyoak (2006): young children are lured by things that look alike
  (the relational shift), and naming the relation helps. DfE Development Matters (2021), Characteristics of Effective
  Learning, 'Creating and thinking critically: making links and noticing patterns in their experience'."""
from dsl import T, U, M

LL = "Learning to Learn"

# ---------------------------------------------------------------- Learning to Learn, ages 4-5 (picture analogies)
T("y90_same_link", M, LL, "Finding the same link: bird and nest, dog and kennel", "4-5",
  "Reason by analogy with pictures: find the link between two things and say it as a sentence ('A bird lives in a nest'); then find the thing that has the same link with a new thing ('A dog lives in a kennel'), not the thing that just goes with it (a dog and a bone) or the thing that looks like it (another dog); test each choice by saying the link sentence with it ('A dog lives in a bone? No!'); use the same idea for other links such as eats, goes on, melts into and grows into ('ice melts into water, so a snowman melts into a puddle'; 'a seed grows into a tree, so an egg hatches into a chick'); and make new pairs that share one link (analogy, A is to B as C is to D, relation; Goswami and Brown 1989 and 1990; Rattermann and Gentner 1998; Richland, Morrison and Holyoak 2006; DfE Development Matters 2021).",
  ["Says the link between two pictures as a sentence ('A bird lives in a nest')",
   "Picks the picture with the same link for a new thing, and passes over one that only goes with it or looks like it",
   "Tests each choice by saying the link sentence with it",
   "Makes a new pair that has the same link"],
  "Play 'same link' in the kitchen: 'A cup holds tea. What holds cereal?' or 'A glove goes on a hand. What goes on a foot?' If {{name}} says 'a spoon', ask them to say the whole sentence, 'A bowl holds cereal', and check it together.",
  [], [("y25_same_different", "s", "Comparing two things one feature at a time comes before comparing the link between one pair with the link between another"),
       ("ey_play_what_know", "s", "Using what you already know in play comes before using a link you know (a bird lives in a nest) to work out a new one")])

# ---------------------------------------------------------------- foundation edges: v1 topics that build on it
U("y90_same_link", "mt_32B7xjUPwF", "s", "Finding the same link between two pairs of pictures comes before linking a new idea to an old one with 'this is like ..., because ...'")
