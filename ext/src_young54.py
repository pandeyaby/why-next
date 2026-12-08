"""Wave 54 (6 Dec 2026): two new topics, because the last six lessons were Science 4-6, Learning to Learn 4-6, English
8-10, Maths 13-14, Personal & Social 6-7 and Science 14-16, so Maths (young) and Learning to Learn were due by
rotation, with ages 2-4 and 7-11 due. Every young v1 Maths topic and every v1 Learning to Learn topic for ages 2-11 is
built or marked skipped as an overlap (checked on 6 Dec 2026 against learn/lessons/*.json by topicId, not only the
queue's done list: 'Division as equal sharing' and 'How Many in Total?' already have lessons 'Dividing by sharing
equally' and 'How many in total?'; 'Multiplying by Tens' ~ 'Mental multiplication and division' (40 x 6)). Board-game
number tracks (~ 'Counting on to add', which jumps a frog along a number track) and Leitner flashcard boxes (~ 'Testing
yourself: retrieval practice', which files cards into Leitner boxes) were rejected as overlaps. Both topics below fill a
gap, checked against lesson titles, key ideas, kid text and labs on 6 Dec 2026:
- Mirror halves: making both sides match (Mathematics, Geometry 4-5): a picture or shape has mirror symmetry when you
  can fold it along a line and the two halves match exactly; the fold line is the mirror line (line of symmetry); each
  part on one side has a partner on the other side, the same distance from the line, so a spot near the fold prints
  near the fold and a spot at the edge prints at the edge (a paint-blot print); the other half is flipped, not slid
  across, so a wing that points left has a partner that points right; partners match in colour and size too; and some
  pictures have no mirror line, while some have more than one (a rectangle has two). Children see up-and-down
  (vertical) mirror symmetry earliest (Bornstein, Ferdinandsen and Gross 1981, Developmental Psychology 17(1): even
  4-month-olds notice it; Bornstein and Krinsky 1985: vertical before horizontal), and young children often build
  symmetric designs with blocks before school (Sarama and Clements 2009, Early Childhood Mathematics Education
  Research). England's National Curriculum names 'line symmetry in a vertical line' in Year 2 geometry; Development
  Matters 2021 (Reception) asks children to 'select, rotate and manipulate shapes to develop spatial reasoning'.
  'Lines of symmetry' (8-9, flagsymm) finds fold lines of polygons (a rectangle has 2, not 4) and completes figures on
  squared paper across vertical, horizontal and diagonal lines; 'Fitting shapes into holes' (2-3) turns shapes to fit;
  'Circles, squares and triangles' (3-4) counts sides and corners; 'Copying and making patterns' (3-4) is repeating
  ABAB patterns. No young lesson teaches folding to test whether halves match, paint-blot prints or flipped halves.
- A memory walk: putting things along a route (Learning to Learn 9-11): the method of loci; pick a route you know
  very well (rooms of your home, the walk to school) with places in a fixed order; put one thing to remember at each
  place, as a big, strange picture that touches the place (giant eggs cracking on the front door), because odd,
  interacting pictures are easier to recall than plain ones; to recall, walk the route in your head and look at each
  place, so the list comes back in order and can even be said backwards; one thing per place, the same order every
  time; it works best for lists in order (a shopping list, the planets, the points of a talk), not for understanding
  why something is true; and it needs practice (Bower 1970, American Scientist 58; Roediger 1980, Journal of
  Experimental Psychology: Human Learning and Memory 6: loci and pegword gave the best ordered recall; Qureshi et al.
  2014, Advances in Physiology Education 38: students using loci scored higher on test questions; Dresler et al. 2017,
  Neuron 93: six weeks of loci training raised recall of 72 words from about 26 to about 62). 'Memory tricks
  (mnemonics)' (8-9, flagmnem) is first-letter sentences, rhymes and spelling sentences; 'Making a picture in my head'
  (7-9) pictures what a text describes; 'Chunking to remember' (6-7) groups items; 'Remembering where things are: look,
  say, check' (3-4) is finding real objects again; 'Testing yourself' (11-12) is flashcards and brain dumps. No lesson
  teaches placing items along a mental route."""
from dsl import T, U, C, P

GE, LL = "Geometry", "Learning to Learn"

# ---------------------------------------------------------------- Mathematics, ages 4-5 (mirror symmetry)
T("y54_mirror_halves", C, GE, "Mirror halves: making both sides match", "4-5",
  "Know that a picture or shape has mirror symmetry when it can be folded along a line so the two halves match exactly, and that this fold line is the mirror line (line of symmetry); test it by folding (a butterfly and a heart match, a boot does not); know that every part on one side has a partner on the other side the same distance from the line, so paint near the fold prints near the fold and paint at the edge prints at the edge; know that the other half is flipped over, not slid across, so a wing pointing left has a partner pointing right; match partners by colour and size too; and know that some pictures have no mirror line while some have more than one (a rectangle has two). Children notice up-and-down mirror symmetry earliest (Bornstein, Ferdinandsen and Gross 1981); England's National Curriculum names line symmetry in a vertical line in Year 2",
  ["Folds a picture and says whether the two halves match",
   "Puts a partner spot the same distance from the fold, on the other side",
   "Chooses the flipped half, not a slid copy, to finish a picture",
   "Finds the fold line on a picture, and says when there is none"],
  "Fold a sheet of paper, open it, drop a blob of paint near the fold on one side and ask {{name}}: 'When we press it shut, where will the print land? Near the fold or near the edge?' Then press and look together.",
  [], [("ey_shape_names", "s", "Knowing the names and corners of simple shapes comes before checking whether their halves match"),
       ("ey_matching", "s", "Matching two things that are the same is the start of matching one half to the other"),
       ("y50_left_right", "s", "A mirror half swaps left and right, so a wing pointing left has a partner pointing right")])

# ---------------------------------------------------------------- Learning to Learn, ages 9-11 (method of loci)
T("y54_memory_walk", P, LL, "A memory walk: putting things along a route", "9-11",
  "Use the method of loci to remember a list in order: pick a route you know very well (the rooms of your home, the walk to school) with places in a fixed order; put one thing at each place as a big, strange picture that touches the place (giant eggs cracking all over the front door), because odd, linked pictures are easier to recall than plain ones; to recall, walk the route in your head and look at each place, so the list comes back in order and can be said backwards too; keep one thing per place and the same order every time; and know that it works best for lists in order, such as a shopping list, the planets or the points of a talk, not for understanding why something is true, and that it needs practice (Bower 1970; Roediger 1980; Qureshi et al. 2014; Dresler et al. 2017)",
  ["Chooses a route they know well and names its places in order",
   "Puts one thing at each place as a big, strange picture that touches the place",
   "Recalls a list in order, and backwards, by walking the route in their head",
   "Says which jobs suit a memory walk (lists in order) and which need understanding instead"],
  "Give {{name}} five things to buy. Ask them to put each one somewhere on the walk from your front door to the kitchen, as a silly picture. At the shop, ask: 'What is waiting at the front door? And on the stairs?'",
  [], [("y14_visualise", "s", "Making a picture in your head is the skill a memory walk uses at every place"),
       ("pr_mnemonics", "s", "First-letter sentences and rhymes are memory tricks for lists; a memory walk is a stronger one for longer lists in order"),
       ("y36_route", "s", "Following a route by its landmarks in order is the same skill, walked in your head")])

# ---------------------------------------------------------------- foundation edge: the v1 topic that builds on it
U("y54_mirror_halves", "mt_hR2Y7NhMSY", "s", "Folding a picture to see if the halves match comes before finding every line of symmetry of a shape")
