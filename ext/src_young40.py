"""Wave 40 (2 Dec 2026): one new young Science topic and one new young Learning to Learn topic, because the last six
lessons were Personal & Social 6-7, English 4-5, Science 5-6, Maths 16-18, English 4-5 and Maths 7-8, so young Learning to
Learn and young Science were due, and every young Learning to Learn and Science topic the ranker still holds overlaps an
existing lesson. Both fill gaps, checked against lesson titles, key ideas, kid text and labs on 2 Dec 2026:
- Ideas from nature: copying how plants and animals solve problems (Science, Scientific Inquiry 6-7): biomimicry for
  young children. People solve problems by copying the part a plant or animal uses for the same job: a burdock burr's
  tiny hooks catch on loops of fur, which gave George de Mestral the idea for the hook-and-loop fastener (walk 1941,
  Swiss patent filed 1951; Velcro Companies, WIPO 'The Velcro IP story', National Inventors Hall of Fame); a hard,
  curved shell for a helmet, webbed feet for swim fins, thorns for a fence, big ears for hearing, spreading roots for
  standing firm. You copy the part that does the job, not the colour or the look, and you test the copy. NGSS 1-LS1-1
  'use materials to design a solution to a human problem by mimicking how plants and/or animals use their external
  parts to help them survive, grow, and meet their needs' (examples: protecting bicyclists by mimicking turtle shells,
  acorn shells and scales; stabilising structures by mimicking animal tails and roots; keeping out intruders by
  mimicking thorns and quills; detecting intruders by mimicking eyes and ears). 'Sketching a design: shape for the job'
  (5-8) sketches a shape that suits a job but copies nothing from nature; 'Camouflage, warning colours and mimicry'
  (7-9) is animals copying animals; 'Pollination & Seed Dispersal' names hooked seeds only as a way seeds travel. No
  lesson teaches copying nature to solve a human problem.
- Say it out loud to remember it (Learning to Learn 7-8): the production effect. Words you say aloud are remembered
  better than words you read silently, because saying them makes them stand out. Pritchard, Heron-Delaney, Malone and
  MacLeod (2020, Child Development 91, 'The production effect improves memory in 7- to 10-year-old children'): hit
  rates 0.84 for words read aloud and 0.68 for words read silently; Icht and Mama (2015, Journal of Child Language):
  5-year-olds remembered pictures they named aloud better than ones they only looked at or heard named. Saying it
  yourself beats hearing someone else say it (MacLeod 2011; Forrin and MacLeod 2018); mouthing helps less than saying
  (MacLeod, Gopie, Hourihan, Neary and Ozubko 2010). 'Thinking aloud' (8-9) says reasoning so slips can be heard;
  'Learning songs and rhymes by heart' (3-4) repeats whole rhymes; 'Memory tricks' and 'Chunking to remember' are other
  memory strategies. No lesson teaches saying key words aloud as a way to remember them."""
from dsl import T, C, P

SI, LL = "Scientific Inquiry", "Learning to Learn"

# ---------------------------------------------------------------- Science, ages 6-7 (biomimicry, NGSS 1-LS1-1)
T("y40_nature_ideas", C, SI, "Ideas from nature: copying how plants and animals solve problems", "6-7",
  "Know that people solve problems by copying a part that a plant or animal uses for the same job (biomimicry): look closely at a burdock burr and find the tiny hooks that catch on loops of fur and wool, which gave George de Mestral the idea for the hook-and-loop fastener (hooks on one strip, loops on the other; two hook strips or two loop strips do not hold); match a human problem to the plant or animal part that already solves it: a hard, curved shell for a helmet that keeps a head safe, wide webbed feet for swim fins, sharp thorns for a fence that keeps animals out, big ears for hearing quiet sounds, wide spreading roots for staying up in the wind; copy the part that does the job (its shape, hardness or hooks), not its colour or the whole animal; and test the copy to see if it works",
  ["Says that a burr sticks because of tiny hooks that catch on loops",
   "Matches a human problem to the plant or animal part that solves the same problem",
   "Picks the part to copy by its job, not by its colour or look",
   "Tests a copied design and says whether it works"],
  "On a walk, look for a plant or animal part that does a job, such as a burr, a thorn, a duck's foot or a snail's shell. Ask {{name}}: 'What job does it do? What could people make that copies it?'",
  [], [("mt_hi8cVycbwn", "s", "Sketching a shape for a job comes before copying a shape that nature already uses for that job"),
       ("mt_fDoE-pL6Jv", "s", "Knowing the body parts animals have comes before copying what those parts do")])

# ---------------------------------------------------------------- Learning to Learn, ages 7-8 (the production effect)
T("y40_say_aloud", P, LL, "Say it out loud to remember it", "7-8",
  "Use saying words aloud as a way to remember them (the production effect): words you say out loud are remembered better than words you only read silently, because saying a word makes it stand out from the rest (in a study of 7- to 10-year-olds, about 84 in 100 words read aloud were recognised later, against about 68 in 100 read silently); saying it yourself works better than hearing someone else say it, because you both move your mouth and hear your own voice; choose the key words to say aloud, such as new or tricky words, rather than every little word; when you must be quiet, mouthing or whispering helps a little, but less than saying it; and try it on your own word list, knowing that one small test can go either way",
  ["Says that words read aloud are remembered better than words read silently",
   "Ranks saying it yourself above hearing someone else and reading silently",
   "Chooses the key words in a page to say aloud",
   "Picks a quiet way to say words (mouthing or whispering) when talking is not allowed"],
  "When {{name}} has new words to learn, such as spellings or science words, ask them to say each key word out loud, not just read it. Next day, ask which words they remember.",
  [], [("ey_by_heart", "s", "Saying rhymes again and again to learn them comes before choosing to say key words aloud to remember them"),
       ("pr_chunking", "s", "Knowing that memory can only hold a few things comes before choosing ways to make words stand out")])
