"""Wave 64 (9 Dec 2026): one new young Science topic aged 4-6, because the last six lessons were Learning to Learn
9-10, Science 9-11, English 7-8, Personal & Social 6-7 and Maths 8-9 (rounding decimals, this run), so a young lesson
for ages 5-7 was due and Learning to Learn was next by rotation. Every young Learning to Learn idea checked this run is
already taught (spacing ~ 'Spacing out practice', flashcards ~ 'Testing yourself: retrieval practice', interleaving ~
'Mixing up practice', grouping to remember ~ 'Chunking to remember', practising the tricky bit ~ 'Getting better with
practice', acting out instructions ~ 'Following two-step instructions' and 'I do, we do, you do'), and young v1 Science
left in the ranker overlaps built lessons, so Science took the slot. Checked against lesson titles, key ideas and kid
text on 9 Dec 2026:
- How animal parents look after their babies (Science, Organisms & Life Processes 4-6): many animal parents help their
  young survive by feeding them (birds bring insects and worms to chicks; mammal mothers feed milk), keeping them warm
  (a hen sits on her eggs; an emperor penguin father keeps the egg on his feet under a fold of warm skin through the
  winter while the mother feeds at sea), keeping them safe (an elephant herd stands round its calves; a mother Nile
  crocodile carries her hatchlings to the water in her mouth) and carrying them (a kangaroo joey in the pouch, a koala
  joey on its mother's back); babies send signals and the parents answer (chicks cheep and open their beaks wide, so
  the parent puts food in; a lost lamb bleats and its mother calls back); dads can do it too (the male seahorse carries
  the eggs in his pouch until they hatch; robin fathers and mothers both feed the chicks); and some animals do not look
  after their young at all: a sea turtle lays about 100 eggs in the sand and swims away, and a common frog lays over
  1,000 eggs and leaves them, so those babies look after themselves from the start. NGSS 1-LS1-2 ('patterns in behavior
  of parents and offspring that help offspring survive'; clarification: signals such as crying and cheeping, responses
  such as feeding, comforting and protecting); DfE Development Matters 2021 (Reception: understand the key features of
  the life cycle of an animal); NC Year 2 'notice that animals, including humans, have offspring which grow into
  adults'. 'Animals and their babies' (174, ages 2-3) names babies and matches them to mothers; 'How Animals Have
  Babies' (631) is eggs versus live birth; 'Animal life stages' (712) is growing up; 'Penguins' mentions huddling, not
  the father keeping the egg. No lesson teaches what parents do to keep their young alive, or that some do nothing."""
from dsl import T, U, C

OL = "Organisms & Life Processes"

# ---------------------------------------------------------------- Science, ages 4-6 (parents caring for young)
T("y64_animal_parents", C, OL, "How animal parents look after their babies", "4-6",
  "Know that many animal parents help their babies survive: they feed them (birds bring insects and worms to chicks, mammal mothers feed milk), keep them warm (a hen sits on her eggs; an emperor penguin father keeps the egg on his feet under a warm fold of skin all winter), keep them safe (elephants stand round their calves; a mother crocodile carries her hatchlings to the water in her mouth) and carry them (a kangaroo joey in the pouch, a koala joey on its mother's back); babies send signals and parents answer (chicks cheep and open their beaks wide for food; a lost lamb bleats and its mother calls back); dads can look after babies too (a seahorse father carries the eggs in his pouch; robin mums and dads both feed the chicks); and some animals do not look after their babies at all (a sea turtle lays about 100 eggs in the sand and swims away; a frog lays over 1,000 eggs and leaves them), so those babies look after themselves (NGSS 1-LS1-2; DfE Development Matters 2021; NC Year 2 animals including humans).",
  ["Names four ways animal parents help their babies: feeding, keeping warm, keeping safe and carrying",
   "Says what a baby's signal means, such as a chick cheeping with its beak open wide for food",
   "Gives an example of a dad looking after babies, such as a penguin or a seahorse",
   "Names an animal whose babies look after themselves, such as a sea turtle or a frog"],
  "Watch birds feeding chicks, or a cat with kittens, with {{name}}, or look at pictures: 'What is the mum or dad doing to help? How does the baby ask for help? Which animals leave their eggs?'",
  [], [("ey_baby_animals", "s", "Knowing that animals have babies of their own kind comes before seeing how the parents look after them")])
U("y64_animal_parents", "mt_-vsLvsxp0L", "s", "Seeing a hen sit on her eggs and a cat feed her kittens milk comes before sorting animals into those that lay eggs and those that have live babies")
