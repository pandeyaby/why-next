"""Wave 73 (11 Dec 2026): two new topics aged 2-11, because the previous run built Maths 16-18 ('Standardising with
z-scores') and English 8-9, so this run's two lessons both had to be aged 2-11, and Learning to Learn, Science and
Personal & Social were next by rotation. Every young v1 Science topic left in the ranker list overlaps a built lesson
(Polar Animals 645, Fossils 543/893/1104, Five Senses 171, Simple food chains 509, Weather forecasting 1041,
Changing shapes of solids 471), and every young v1 and ext Learning to Learn topic without a lesson is skipped as an
overlap, so both are ext topics in domains whose ext summaries exist (Ecosystems & Habitats 5, Learning to Learn 9).
Checked against lesson titles, key ideas, kid text and labs on 11 Dec 2026:
- Bird beaks: the shape fits the food (Science 5-6): a bird's beak is its tool for eating, and its shape fits the
  food it eats: short, thick, strong beaks crack seeds (finches, sparrows); long, thin beaks reach nectar deep inside
  flowers (hummingbirds, sunbirds); sharp, hooked beaks tear meat (eagles, owls); wide, flat bills with comb-like
  edges sieve food out of water and mud (ducks); strong, pointed beaks drill into wood for insects (woodpeckers);
  long, dagger beaks grab fish (herons); long, thin, curved beaks probe deep mud for worms (curlews). No beak is best
  for every food, so you can tell what a bird eats by looking at its beak, and a bird cannot swap its beak for a new
  food. NC 2013 Year 2 (living things are suited to their habitats) and Year 6 (animals adapted to suit their
  environment); NGSS 1-LS1-1 and K-LS1-1; the classroom 'bird beak buffet' model with tools as beaks; Grant and
  Grant (2002, 2006) for Galapagos finch beak depth and seed size (adult text only).
  'Animal Body Groups' (5) says birds have beaks; 'Herbivores, Carnivores & Omnivores' (5) sorts animals by what they
  eat, not by mouth shape; 'Animal camouflage' (529) and 'Camouflage, warning colours and mimicry' (1038) are about
  colour; 'Structural Adaptations' (9-11) names an eagle's beak as one example among many. No lesson teaches
  matching beak shape to food, testing beak tools on foods, or predicting a bird's food from its beak.
- Make it, don't just read it: the generation effect (Learning to Learn 9-10): you remember a word or fact better
  when you make it yourself from a clue (hot, c _ _ d) than when you just read it (hot, cold): Slamecka and Graf
  (1978), JEP: Human Learning and Memory 4(6): 592-604; Bertsch, Pesta, Wiscott and McDaniel (2007), Memory &
  Cognition 35(2): 201-210, a meta-analysis of 86 studies with an average effect size of about 0.40; making takes
  more effort and can feel harder, but that effort is what helps; the clue should let you make it (first letters, an
  opposite or a rhyme), and you must check the answer straight after so a wrong try is fixed; hide the key word of a
  fact, not a little word like 'the'. 'Testing yourself (retrieval practice)' (242) recalls after study; 'Guessing
  before you learn (pretesting)' (1151) guesses before any study; 'Elaboration and concept maps' (745) asks why and
  links ideas; 'Taking useful notes' (730) and 'Memory tricks (mnemonics)' (485) are other tools. No lesson teaches
  making the answer during first study instead of reading it, or how to turn notes into make-it cards."""
from dsl import T, C, M

EH = "Ecosystems & Habitats"
LL = "Learning to Learn"

# ---------------------------------------------------------------- Science, ages 5-6 (beak shape fits food)
T("y73_beaks", C, EH, "Bird beaks: the shape fits the food", "5-6",
  "Know that a bird's beak is its tool for eating and that the shape of the beak fits the food the bird eats: a short, thick, strong beak cracks seeds (finch, sparrow); a long, thin beak reaches nectar deep inside a flower (hummingbird); a sharp, hooked beak tears meat (eagle, owl); a wide, flat bill with comb-like edges sieves food out of water and mud (duck); a strong, pointed beak drills into wood for insects (woodpecker); a long, dagger beak grabs fish (heron); a long, thin, curved beak probes deep mud for worms (curlew); no beak is best for every food, so you can tell what a bird eats by looking at its beak, and a bird cannot swap its beak for a new food (NC 2013 Year 2, living things suited to their habitats; NGSS 1-LS1-1 and K-LS1-1; the classroom bird beak buffet, using tools as model beaks).",
  ["Matches a short thick beak to seeds, a long thin beak to nectar, a hooked beak to meat and a flat bill to food in water",
   "Tests a model beak on different foods and says which food it works for and why",
   "Looks at a new bird's beak and says what it probably eats",
   "Says that no one beak is best for every food"],
  "Next time you see birds with {{name}}, look at a beak together: 'Is it short and thick, long and thin, hooked or flat? What do you think it eats?' Try it with kitchen tools: tongs, a straw, a spoon and a nutcracker as beaks.",
  [], [("mt_fDoE-pL6Jv", "h", "Knowing that birds have beaks, feathers and wings comes before comparing the shapes of different birds' beaks"),
       ("mt_13CtLTcWUB", "s", "Knowing that some animals eat plants and some eat meat comes before matching beak shapes to seeds, nectar and meat"),
       ("ey_animal_homes", "s", "Knowing where different animals live comes before seeing how a beak fits the food a bird finds there: seeds in fields, fish in rivers, nectar in flowers")])

# ---------------------------------------------------------------- Learning to Learn, ages 9-10 (generation effect)
T("y73_make_it", M, LL, "Make it, don't just read it: the generation effect", "9-10",
  "Use the generation effect: a word or fact you make yourself from a clue is remembered better than one you only read (reading 'hot, cold' versus making 'hot, c _ _ d'), across many studies (Slamecka and Graf 1978; Bertsch et al. 2007, Memory & Cognition 35(2), a meta-analysis of 86 studies, average effect size about 0.40); making takes more effort and can feel harder or slower, but the effort is what helps; give yourself a clue that lets you make it (first letters, an opposite, a rhyme or a question) rather than no clue at all or the whole answer; always check the answer straight after so a wrong try is fixed; turn notes into make-it cards by hiding the key word of a fact, not a little word like 'the' or 'is'.",
  ["Says that words made from a clue are usually remembered better than words only read, even though making feels harder",
   "Turns a fact into a make-it card by hiding its key word, not a little word",
   "Chooses a clue that lets them make the word: not the whole word, not nothing at all",
   "Checks the answer straight after each try so a wrong try gets fixed"],
  "When {{name}} has spellings or facts to learn, make cards together that hide one key word with a clue ('The heart pumps bl _ _ _'). Say the answer, then flip to check. Ask: 'Which ones stuck better tomorrow, the ones you read or the ones you made?'",
  [], [("y31_guess_first", "h", "Guessing before you learn and then checking the answer comes before making each word yourself from a clue as you study, then checking it"),
       ("y40_say_aloud", "s", "Saying a word out loud to make it stand out comes before making the word yourself from a clue, which makes it stand out even more"),
       ("y17_help_friend", "s", "Giving a friend a clue instead of the answer comes before giving yourself a clue so you can make the answer")])
