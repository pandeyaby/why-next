"""Wave 93 (17 Dec 2026, ~noon run): two new topics aged 2-4, Learning to Learn 3-4 and Science 3-4. The ~6 AM run
named Learning to Learn, Science and English, and ages 2-4, 11-14 and 16-18, as due next. Learning to Learn still has
the fewest flagship lessons at ages 2-4 (18) and every v1 Learning to Learn topic for ages 2-11 is built or skipped as
an overlap; every unbuilt young v1 Science topic is built or skipped too, so both are new.
Checked against lesson titles, key ideas, kid text and labs on 17 Dec 2026:
- Using a tool to reach it: long enough, stiff, with a hook (Learning to Learn 3-4): 'Trying a different way'
  (skipped: turn the piece, big block at the bottom), 'Making a simple plan for play' (423: get the things the plan
  needs), 'Exploring how things work' (a torch switch, a peg), 'Hands-On Problem Solving' (5-6, flagtools: maths tools
  such as fingers and ten frames) and 'Persisting When It's Hard'. No lesson teaches means-end problem solving with a
  tool: when a toy is out of reach, look at what a tool can do before you try it: it must be long enough to get past
  the toy, stiff so you can push it out (a ribbon or a rope flops), and have a hook or a bent end that can get behind
  the toy and pull it back (a straight stick slides past or pushes it further away); a big or thick tool is not better
  if it is short; the same three checks work on a new problem with tools that look different (a toy rake, a walking
  stick); and when something is high up, near water or near a road, ask a grown-up instead of climbing or leaning.
  Chen and Siegler (2000) Monographs of the Society for Research in Child Development 65(2): toddlers aged 1.5 to 2.5
  learn to pick the one tool that is long enough and has the right end to pull a toy closer, and carry the idea to
  new problems with tools that look different; Bates, Carlson-Luden and Bretherton (1980) Infant Behavior and
  Development 3: 127-140 (infants use sticks and hooks to pull toys); Brown (1990) Cognitive Science 14(1): 107-133;
  Keen (2011) Annual Review of Psychology 62: 1-21 (problem solving in young children); DfE (2021) Statutory
  framework for the EYFS, 1.15 characteristics of effective teaching and learning, 'creating and thinking critically:
  children ... develop strategies for doing things'.
- Cooking changes food: some changes go back, some stay (Science 3-4): 'Melting and freezing' (4-5, flagmelt: ice
  and water, a change that goes both ways), 'Mixing things together' (flour and water into dough), 'Looking closely and
  noticing changes', 'Hot, warm and cold', 'Reversible changes' (9-10) and 'Irreversible changes' (9-11, burning,
  rusting and acids, with those words). No young lesson teaches that heating changes food and that some of those
  changes go back when the food cools (melted chocolate and butter go hard again) while others stay for good (a runny
  egg goes white and firm, bread becomes toast, runny cake mix becomes a soft cake, hard corn kernels pop into
  popcorn): putting cooked food in the fridge makes it cold, not raw again; and a grown-up does the cooking, because
  pans, ovens and steam are hot. DfE (2021) Development Matters, Understanding the World, 3 and 4 year olds: 'Talk about
  the differences between materials and changes they notice'; DfE (2013) National Curriculum Science Year 5 Properties
  and changes of materials (reversible and not usually reversible changes, the later formal version); Driver,
  Squires, Rushworth and Wood-Robinson (1994) Making Sense of Secondary Science, Routledge (children's ideas about
  chemical change, including that cooling or waiting undoes a change)."""
from dsl import T, U, M, C

LL, MM = "Learning to Learn", "Matter & Materials"

# ---------------------------------------------------------------- Learning to Learn, ages 3-4 (tool use to reach)
T("y93_tool_reach", M, LL, "Using a tool to reach it: long enough, stiff, with a hook", "3-4",
  "Solve an out-of-reach problem with a tool (means-end problem solving): when a toy has rolled behind a gate or under a bed, look at what each tool can do before you try it; the tool must be long enough to get past the toy, stiff so you can push it out (a ribbon, a rope or a scarf flops down), and have a hook or a bent end that can get behind the toy and pull it back (a straight stick slides past it or pushes it further away); a big, thick or bright tool is no better if it is too short; use the same checks on a new problem with tools that look different, such as a toy rake or a walking stick; and when a thing is high up, in water or near a road, ask a grown-up instead of climbing or leaning (tool use, problem solving, long enough, stiff, floppy, hook; Chen and Siegler 2000; Bates, Carlson-Luden and Bretherton 1980; Keen 2011; DfE EYFS statutory framework 2021, creating and thinking critically).",
  ["Picks a tool that is long enough to get past a toy that is out of reach",
   "Chooses a tool with a hook or a bent end to pull a toy back, and says why a straight stick slides past",
   "Says why a floppy ribbon or rope cannot push out to the toy",
   "Uses the same checks to choose a different-looking tool for a new problem, and asks a grown-up when a thing is high up or near water"],
  "Roll a ball under the sofa and put out a wooden spoon, a skipping rope and a toy rake. Ask {{name}} which one will get the ball back and why, before they try. Did they look for long enough, stiff and something to catch the ball?",
  [], [("ey_how_things_work", "s", "Trying out what an everyday thing does comes before choosing a tool by what it can do"),
       ("ey_having_a_go", "s", "Being willing to have a go comes before testing a tool and trying a better one when it does not work")])
U("y93_tool_reach", "mt_20WfHhnL39", "s", "Choosing a tool by what it can do to reach a toy comes before choosing familiar tools, such as fingers or a ten frame, to solve a maths problem")

# ---------------------------------------------------------------- Science, ages 3-4 (heating changes food)
T("y93_cook_change", C, MM, "Cooking changes food: some changes go back, some stay", "3-4",
  "Notice and talk about how heating changes food, and that some of these changes go back when the food cools while others stay for good: chocolate and butter melt when warm and go hard again when cool, and ice melts into water that can freeze again; but a runny egg goes white and firm when it is cooked, bread turns brown and crunchy into toast, runny cake mix bakes into a soft cake and hard corn kernels pop into popcorn, and none of these goes back; putting cooked food in the fridge makes it cold, not raw again; describe the change with before and after words (runny, firm, soft, hard, crunchy, brown); and remember that a grown-up does the cooking, because pans, ovens and steam are hot (heating, cooling, melting, change that goes back, change that stays; DfE Development Matters 2021, 3 and 4 year olds 'talk about the differences between materials and changes they notice'; reversible and irreversible changes, DfE National Curriculum 2013 Year 5).",
  ["Says what happens to an egg, bread or popcorn kernels when they are heated",
   "Says that melted chocolate or butter goes hard again when it cools",
   "Sorts food changes into ones that go back and ones that stay",
   "Says that a cooked egg or a piece of toast put in the fridge stays cooked, and that a grown-up does the cooking"],
  "When you make toast or boil an egg, ask {{name}} first, 'What will the heat do?', then look together after. Later ask, 'If we put the toast in the fridge, will it turn back into bread?' Melt a square of chocolate in a warm hand and let it set again to compare.",
  [], [("ey_hot_cold", "h", "Knowing hot, warm and cold comes before noticing what heating and cooling do to food"),
       ("ey_noticing_changes", "h", "Saying what is different now from before comes before describing how cooking changes food"),
       ("ey_mixing", "s", "Talking about how flour and water change when mixed comes before talking about how cake mix changes when baked")])
U("y93_cook_change", "mt_UKmtuAsSLN", "s", "Noticing that melted chocolate goes hard again when it cools comes before naming melting and freezing as reversible changes")
U("y93_cook_change", "mt_rbPioPELM1", "s", "Noticing that a cooked egg or toast never goes back comes before learning that some changes make new materials and cannot be undone")
