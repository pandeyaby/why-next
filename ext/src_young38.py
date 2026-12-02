"""Wave 38 (1 Dec 2026): one new young Science topic, because the last six lessons were English 3-4, Science 9-11,
Learning to Learn 6-7, Maths 4-5, Personal & Social 6-7 and English 4-5, so young Science was due, and the ranker holds
no Science topic for ages 2-11 without a lesson. It fills a gap, checked against lesson titles, key ideas, kid text and
labs on 1 Dec 2026:
- Hibernation: a long winter sleep (Science, Ecosystems & Habitats 5-6): why and how some animals hibernate. In winter
  there is little food (for a hedgehog: beetles, caterpillars and worms), so a hedgehog eats lots in autumn to store
  fat, builds a nest of dry leaves and grass, and then its body nearly stops: its heart slows from about 190 beats a
  minute to about 20, its body cools from about 35 degrees C to 10 degrees C or less, and it breathes only once every
  few minutes (British Hedgehog Preservation Society, Hibernation leaflet L2). It lives on its stored fat, and waking
  up uses that fat fast, so a hibernating animal must be left alone and not brought into a warm shed (BHPS). In the UK
  only hedgehogs, dormice and bats truly hibernate (The Wildlife Trusts); grey squirrels stay awake and dig up the nuts
  they hid, robins stay and fluff up, and swallows fly south. It ends around mid-March to early April. 'Animal
  Migration' (7-9) only says that hibernation is staying put, not migration; 'Structural Adaptations' (9-11) names
  hibernating once as a behavioural adaptation; 'Seasonal changes' and 'Nocturnal Animals' do not teach it. No lesson
  teaches why animals hibernate, what happens to the body, or why you must not wake one. National Curriculum KS1 Year 1
  'observe changes across the four seasons'; Year 2 'animals, including humans, have offspring which grow into adults'
  and 'basic needs of animals for survival (water, food and air)'; NGSS K-LS1-1 'patterns of what plants and animals
  need to survive'."""
from dsl import T, C

EH = "Ecosystems & Habitats"

# ---------------------------------------------------------------- Science, ages 5-6 (hibernation)
T("y38_hibernation", C, EH, "Hibernation: a long winter sleep", "5-6",
  "Know that some animals, such as hedgehogs, dormice and bats, hibernate: they spend the winter in a very deep sleep because there is little food to find; in autumn a hedgehog eats lots of beetles, worms and caterpillars to store fat, then builds a nest of dry leaves and grass; while it hibernates its heart beats very slowly (about 20 times a minute instead of about 190), its body goes cold and it hardly breathes, so it uses very little of its stored fat; waking it up uses lots of that fat, so a hibernating animal must be left alone and not brought indoors; other animals do something else in winter: a squirrel stays awake and finds the nuts it hid, a robin stays and fluffs up its feathers, a swallow flies away to a warm place; and in spring the hedgehog wakes up thin and hungry",
  ["Says why a hedgehog eats lots in autumn: to store fat to live on all winter",
   "Says that a hibernating hedgehog's heart beats very slowly and its body goes cold",
   "Sorts animals into those that hibernate, those that fly away and those that stay awake in winter",
   "Explains why a hibernating hedgehog should be left alone in its nest"],
  "On an autumn walk, look under hedges and leaf piles with {{name}} (without lifting them). Ask: 'Which animals might sleep in here all winter? What did they do to get ready?'",
  [], [("mt_go5i87u2b9", "s", "Noticing how the seasons change comes before learning how some animals get through winter"),
       ("ey_animal_homes", "s", "Knowing where animals live comes before learning that some build a winter nest")])
