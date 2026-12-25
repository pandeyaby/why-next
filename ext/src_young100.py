"""Wave 100 (24 Dec 2026, evening run): two new topics aged 3-4, Science 3-4 and English 3-4. The previous run
(~noon) built Personal & Social 3-4 and Maths 4-5, so Science and English are due by rotation; both lessons are
aged 2-11 (the last six lessons are 6 of 6 ages 2-11). Every young v1 Science and English topic without a lesson is
built or skipped as an overlap, so both are new.
Checked against lesson titles, key ideas, kid text and labs on 24 Dec 2026:
- See-through or not? Look through it (Science 3-4): 'Hard, soft, rough and smooth' (3-4, touch), 'Naming everyday
  materials' (5-6), 'Soaks up or keeps out?' (4-6), 'Light, dark and shadows' (4-5) and 'Transparent, Translucent &
  Opaque' (6-7, the formal terms and light). No young lesson asks children to hold a material up and look through it:
  see-through (clear glass), a bit see-through (blurry, tracing paper or frosted glass) or not see-through (card),
  judging by looking, not by feel or by the name of the material; a see-through window lets you see out, a not
  see-through curtain hides. DfE Development Matters 2021, Understanding the World 3-4 (explore materials with
  different properties); EYFS ELG The Natural World.
- Say the sounds: split a word into its sounds (English 3-4, Phonics): 'Oral blending' (3-4, the other way: sounds
  pushed together into a word), 'Segmenting Words into Sounds' (4-7, segmenting to spell, with sound boxes and
  letters), 'How many words? One clap for each word' (3-4, words in a sentence), 'Hearing the last sound in a word'
  and 'Same first sound'. No young lesson teaches oral segmenting on its own: say a spoken word slowly, pull it apart
  into its sounds in order (c-a-t), tap or count one for each sound, and keep two letters that make one sound (sh)
  as one sound. Letters and Sounds Phase 1 Aspect 7 (oral blending and segmenting); DfE Development Matters 2021
  Communication and Language / Literacy 3-4.
"""
from dsl import T, U, M, P, C, L

MM, PH = "Matter & Materials", "Phonics & Word Reading"

# ---------------------------------------------------------------- Science, ages 3-4 (see-through materials)
T("y100_seethru", C, MM, "See-through or not? Look through it", "3-4",
  "Hold a material up and look through it: if you can see clearly through it, like clear glass or clear plastic, it is see-through; if you can see something but it looks blurry, like tracing paper or frosted glass, it is a bit see-through; if you cannot see through it at all, like card, wood or a curtain, it is not see-through. Find out by looking, not by touching: a hard thing can be see-through and a soft thing can be not see-through. Pick see-through for a window so you can see out, and not see-through for a curtain or a box lid to hide what is behind (see-through, a bit see-through, not see-through, look through, clear, blurry, hide; DfE Development Matters 2021 Understanding the World 3-4; EYFS ELG The Natural World).",
  ["Holds a material up and looks through it to test it",
   "Sorts materials into see-through, a bit see-through (blurry) and not see-through",
   "Judges by looking, not by how the material feels or what it is called",
   "Picks see-through to see out and not see-through to hide"],
  "Hold a clear plastic cup, a sheet of tracing paper and a piece of card up in front of a toy with {{name}}. Ask, 'Which one can you see the toy through? Which one hides it?'",
  [], [("ey_materials_feel", "s", "Exploring how materials feel comes before testing what you can see through them")])
U("y100_seethru", "mt_p6frRFuxS6", "s", "Sorting materials by looking through them is the start of transparent, translucent and opaque")

# ---------------------------------------------------------------- English, ages 3-4 (oral segmenting)
T("y100_oralseg", L, PH, "Say the sounds: split a word into its sounds", "3-4",
  "Split a spoken word into its sounds, with no letters: say the word, then say it slowly and pull it apart into its sounds in order, like c-a-t for cat. This is oral segmenting, the other way round from oral blending. Tap, clap or count once for each sound to find how many sounds a word has: cat has 3, dog has 3, sun has 3. Listen to the sounds, not the letters: two letters can make one sound, so ship is sh-i-p, 3 sounds, and duck is d-u-ck, 3 sounds. Say the sounds in the order you hear them, from the start to the end (segmenting, sounds, split, pull apart, in order, how many sounds; Letters and Sounds Phase 1 Aspect 7; DfE Development Matters 2021 Literacy 3-4).",
  ["Says a spoken word slowly and splits it into its sounds in order",
   "Taps or counts once for each sound to say how many sounds a word has",
   "Counts two letters that make one sound, like sh, as one sound",
   "Says the sounds in order from the start of the word to the end"],
  "Say 'dog' to {{name}} and pull it apart together: d-o-g, tapping once for each sound. Ask, 'How many sounds did we tap?'",
  [], [("y11_oral_blend", "s", "Pushing sounds together into a word (oral blending) and pulling a word apart into its sounds (oral segmenting) are the two sides of hearing sounds in words")])
U("y100_oralseg", "mt_BhYJZUsErp", "s", "Splitting a spoken word into its sounds comes before segmenting a word to spell it with letters")
