"""Wave 109 (31 Dec 2026): one new topic, English (ages 5-6): in a simple active English statement, the noun before the
action verb says who does the action and the noun after it says who or what receives it. Swapping the nouns reverses
the action.
English for ages 5-6 was last built on 15 Dec 2026. English had one lesson in the last six.
Checked against lesson titles, key ideas, kid text and labs on 31 Dec 2026:
- Who does it? Word order in a sentence (English 5-6): 'Building sentences' (279, flagsent) joins who and what they do into a
  complete sentence; 'Basic Nouns & Verbs' (247) names nouns and verbs; 'He, she and they' (1270, 3-4) teaches pronoun
  forms; 'Subject-verb agreement' (415, 6-7) matches verbs to subjects; 'Where you put "only" changes the meaning'
  (1318, 8-9) moves a focusing adverb; 'Active and passive voice' (10-11) changes voice while keeping the meaning.
  None swaps the two actors of a reversible active sentence to show that the action itself reverses.
  North Star pillars 1, 2 and 3.
  DfE 2013 National Curriculum English, Year 1: writing simple sentences; Year 3 and 4 grammar: subject and object.
  CCSS L.1.1: demonstrate command of the conventions of standard English grammar and usage.
"""
from dsl import T, L

T("y109_who_does_it", L, "English Thinking", "Who does it? Word order in a sentence", "5-6",
  "In a simple active English statement, the subject comes before the action verb and the object comes after it. In 'The dog chases the cat', the dog does the chasing and the cat is chased. Swapping the two animals keeps the same words but changes what happens: 'The cat chases the dog'. Knowing which animals appear in a sentence is not enough to know what happened; read them in order and check the sentence against what was seen. This applies to active statements with an action verb, not to passive sentences or questions (word order, subject, verb, object, active voice, reversible sentences; DfE 2013 National Curriculum English Year 1, writing composition: writing simple sentences; CCSS L.1.1.j).",
  ["Says who does the action in a simple active sentence",
   "Swaps two animals to reverse an action",
   "Builds a sentence that matches a picture of an action",
   "Explains why the same words in a different order can tell a different story"],
  "Act out 'The teddy pushes the duck' with two toys, then swap the toys' roles. Ask {{name}} to say the new sentence and explain how it changed.",
  [], [("mt_N8CpN1EJrP", "h", "Building a complete sentence comes before seeing how the order of its parts decides who does the action")])
