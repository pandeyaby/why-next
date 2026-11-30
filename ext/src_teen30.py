"""Wave 30 (28 Nov 2026): one new topic for ages 12-13, because Personal & Social for ages 11-14 has the fewest lessons
of any core cell after Learning to Learn and no lesson teaches gambling. Checked on 28 Nov 2026: 'Risk, Uncertainty,
and Cognitive Bias' (11-12) is availability, present and optimism bias; 'Simple Chance Experiments' only mentions a
game; 'Peer Pressure and Resisting It' (9-10) and 'Money basics: budgeting and saving' (14-16) do not cover it; the
Life Skills topic 'Scams & Online Safety' (9-11) is fraud, not gambling.
- Gambling, loot boxes and the house edge (Personal & Social, Responsible Decision-Making 12-13): gambling is risking
  money on a result decided by chance; every game is built with a house edge, so the more you play the closer your
  loss gets to that share (European roulette: 18 of 37 pockets win on red, so each 1 pound bet loses about 2.7p on
  average); results do not remember (after a run of black, red is still 18 in 37: the gambler's fallacy); a near miss
  is a loss; chasing losses and spending more than planned are warning signs; paid loot boxes are random prizes for
  money (a 1% item is not certain in 100 boxes: about 63%); in the UK you must be 18 to gamble; and help is a trusted
  adult or a helpline. DfE (2019) RSHE statutory guidance, Internet safety and harms (risks of online gambling
  including the accumulation of debt); Gambling Act 2005; DCMS (2023) loot box guidance and Ukie industry principles;
  Gambling Commission young people and gambling research; KS3 probability."""

from dsl import T, C

RDM = "Responsible Decision-Making"

T("w30_gambling", C, RDM, "Gambling, loot boxes and the house edge", "12-13",
  "Know that gambling is risking money on a result decided by chance and that every game has a house edge, so the more you play the closer your loss gets to that share (on a European roulette wheel 18 of 37 pockets win on red, so each 1 pound bet loses about 2.7p on average); that results do not remember, so a win is never due after a losing run (the gambler's fallacy) and a near miss is a loss; that chasing losses and spending more than planned are warning signs; that paid loot boxes are random prizes for real money, and a 1 in 100 item is not certain even after 100 boxes; that in the UK you must be 18 to gamble; and where to get help",
  ["Explains the house edge with expected loss per bet",
   "Says why a win is not 'due' after a losing streak",
   "Works out the chance of getting a rare loot box item in n boxes and names warning signs of harm"],
  "Ask {{name}}: on a roulette wheel with 18 red pockets out of 37, what happens to a 100 pound pile after thousands of 1 pound bets on red, and why?",
  [], [("mt_JiZ3H90Xg8", "s", "Judging risk and cognitive bias is the base for seeing why gambling feels better than it pays"),
       ("mt_J4j7d3iAfg", "s", "Chance experiments give the idea that each result is independent"),
       ("mt_JivEBTD_KV", "s", "Resisting pressure from friends applies to bets and loot boxes too")])
