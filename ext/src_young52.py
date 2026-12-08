"""Wave 52 (5 Dec 2026): one new topic for ages 8-10, because the last six lessons were Personal & Social 4-5, Science
15-17, Maths 4-6, English 4-5, Science 4-6 and Learning to Learn 4-6, so Maths and English were due by rotation and
ages 7-11 were overdue. The ranker holds no English topic for ages 2-13 without a lesson, and every v1 English
(group, age) for ages 7-10 already has a v1 cluster, so the topic sits in English Thinking (the group of v1 'Monitoring
Comprehension' and 'Knowing What You Don't Know'), which has none at age 8. The Maths lesson this run is the v1 gap
'Expanding Double Brackets' (13-14), which is already in the viewer graph.
Checked against lesson titles, key ideas, kid text and labs on 5 Dec 2026:
- Context clues: working out a new word (English Thinking 8-10): use the words around an unfamiliar word to work out
  what it means (CCSS L.3.4a and L.4.4a: 'use context (e.g., definitions, examples, or restatements in text) as a clue
  to the meaning of a word or phrase'; L.5.4a adds contrasts; England's National Curriculum Years 3-4: 'checking that
  the text makes sense to them, discussing their understanding and explaining the meaning of words in context').
  Read the whole sentence and the ones round it; look for a signal: a definition clue (is, means, is called), a
  restatement clue set off by 'or', commas or dashes ('arid, or very dry'), a contrast clue after 'but', 'unlike' or
  'instead of' that points the other way ('timid, but her brother was bold'), and an example clue after 'such as' or
  'for example' ('crustaceans, such as crabs and shrimps'); make a guess and test it by putting it in place of the
  word; know that some sentences give a weak clue or none ('Sam saw a gibbon') so the guess must be checked in a
  dictionary when the word matters (Beck, McKeown and McCaslin 1983: not all contexts are equal); and know that one
  meeting with a word teaches only part of it (Swanborn and de Glopper 1999: about 15 in 100 unknown words met once
  in reading are learned), so meeting it again helps. Clue types follow Baumann et al. 2002 (definition, synonym,
  antonym, example, general); teaching children to use context works (Fukkink and de Glopper 1998).
  'Monitoring Comprehension' (6-8) names reading on for a clue as one fix-up but teaches no clue types; 'Words with
  two meanings: bat, bark and duck' (4-5) picks between two known meanings; 'Literal vs Figurative Language' (8-9) is
  idioms; 'Greek and Latin Roots for Word Meaning' (9-11) and 'Word Families and Root Words' (7-9) use the parts of the
  word itself; 'Decoding unfamiliar words' (7-9) is saying the word, not its meaning."""
from dsl import T, P

ET = "English Thinking"

# ---------------------------------------------------------------- English, ages 8-10 (context clues)
T("y52_context_clues", P, ET, "Context clues: working out a new word", "8-10",
  "Use context clues to work out the meaning of an unfamiliar word (CCSS L.3.4a, L.4.4a: definitions, examples or restatements; L.5.4a: contrasts): read the whole sentence and the ones around it; look for a signal: a definition clue (is, means, is called), a restatement clue set off by 'or', commas or dashes ('arid, or very dry'), a contrast clue after 'but', 'unlike' or 'instead of' that points to the opposite ('timid, but her brother was bold'), and an example clue after 'such as' or 'for example' ('crustaceans, such as crabs and shrimps'); make a guess and test it by putting it in the sentence in place of the word; know that some sentences give only a weak clue ('Sam saw a gibbon'), so a guess is checked in a dictionary when the word matters (Beck, McKeown and McCaslin 1983); and know that one meeting with a word in a book teaches only part of its meaning (Swanborn and de Glopper 1999: about 15 in 100 unknown words met once are learned), so meeting it again helps",
  ["Finds the words in a sentence that explain an unfamiliar word",
   "Names the signal word for a restatement, contrast or example clue (or, but, such as)",
   "Tests a guess by putting it in place of the word and asking if the sentence still makes sense",
   "Says when a sentence gives only a weak clue and the word needs a dictionary"],
  "When {{name}} meets a new word in a book, cover the dictionary and ask: 'Which words near it give you a clue? Is there an or, a but or a such as?' Then try the guess in the sentence together before you look it up.",
  [], [("mt_GugVunb2lI", "s", "Noticing that a word has stopped the sentence making sense comes before using the words around it to work the word out"),
       ("y37_two_meanings", "s", "Using the rest of a sentence to tell which meaning of bat is meant comes before using it to work out a word you have never met"),
       ("mt_14OR-MhGJ9", "s", "Saying an unfamiliar word comes before working out what it means from the words around it")])

