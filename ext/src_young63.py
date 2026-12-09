"""Wave 63 (9 Dec 2026): one new Personal & Social topic aged 6-7, because the last six lessons were Learning to Learn
4-5, Science 8-9, English 11-14, Personal & Social 14-15, Learning to Learn 9-10, Science 9-11 and English 7-8, so a
young Personal & Social lesson for ages 5-7 was due by rotation. The young v1 Maths and Science left in the ranker
pool overlap built lessons (see the queue notes). Checked against lesson titles, key ideas and kid text on 9 Dec 2026:
- Joking or hurting? (Personal & Social 6-7): a joke is only a joke if everyone is having fun, including the person
  it is about; you check by looking at their face and body (not laughing, going quiet, looking down, walking away,
  saying stop); when you see those signs you stop, even if you meant it kindly, because 'I was only joking' does not
  undo hurt feelings; you say sorry; and if someone keeps teasing you after you say stop, you tell a grown-up.
  PSHE Association Programme of Study (2020), Key Stage 1 Relationships R10 ('bodies and feelings can be hurt by
  words and actions'), R11 (how people may feel if they experience hurtful behaviour) and R12 ('hurtful behaviour
  (offline and online) including teasing, name-calling, bullying and deliberately excluding others is not acceptable;
  how to report bullying'); DfE (2019) Relationships Education statutory guidance, 'Respectful relationships' and
  'Caring friendships'. 'Understanding bullying' (333) is hurting on purpose again and again with more power;
  'Bystanders and upstanders' (351) is what onlookers do; 'What makes someone a good friend' (402) and 'Saying sorry
  and making up' (405) do not teach reading whether a joke is still fun for the other person; 'Feelings versus
  actions' (435) is about one's own feelings. No lesson teaches telling a shared joke from hurtful teasing."""
from dsl import T, C

FC = "Friendship & Cooperation"

# ---------------------------------------------------------------- Personal & Social, ages 6-7 (joking or hurting)
T("y63_joke_or_hurt", C, FC, "Joking or hurting? Funny for everyone, or stop", "6-7",
  "Tell a shared joke from hurtful teasing: a joke is only a joke if everyone is having fun, including the person it is about; check their face and body, because a real laugh, joining in and making a joke back mean fun, while not laughing, going quiet, looking down, a forced smile, walking away or saying stop mean it has stopped being fun; when you see those signs you stop straight away, even if you meant it kindly, because 'I was only joking' does not undo hurt feelings; say sorry and change the game; jokes about how someone looks, talks or what they cannot help hurt most; and if someone keeps teasing you after you say stop, tell a grown-up, because teasing that goes on after stop is not OK (PSHE Association Programme of Study 2020, KS1 R10-R12; DfE 2019 Relationships Education, Respectful relationships).",
  ["Says that a joke is only a joke if the person it is about is having fun too",
   "Names signs that a joke has stopped being fun: not laughing, going quiet, looking down, walking away, saying stop",
   "Stops and says sorry when they see those signs, instead of saying 'I was only joking'",
   "Says stop clearly, and tells a grown-up if someone keeps teasing after stop"],
  "Next time {{name}} plays a silly game with a friend, ask: 'How did you know your friend was still having fun? What would tell you it was time to stop?'",
  [], [("mt_HBcvu0UxYe", "s", "Knowing that a good friend is kind and fair comes before checking whether a joke is fun for everyone"),
       ("ey_sorry", "s", "Saying sorry and making up is what you do when a joke has hurt someone")])
