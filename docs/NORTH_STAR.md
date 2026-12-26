# North Star: what Why Next? is for

Abhinav Pandey, 25 Dec 2026. Read this before choosing a new topic or designing a flagship lab. It sits above the mechanical bar in [`learn/pipeline/RUBRIC.md`](../learn/pipeline/RUBRIC.md): a lesson can pass every automatic gate and still miss the point.

## The distinction that matters

Kids growing into the **2032–2044** world will share the planet with tools that outperform humans on routine intellectual work: recall, formula grinding, tidy prose, and other tasks that reward pattern-matching.

Two kinds of learning are easy to confuse:

| Kind | What it optimises for | What it leaves the learner without |
|---|---|---|
| Learning something **to perform a task** | Producing the expected answer or output | A way to notice when a fluent answer is wrong |
| Learning something **because it shapes how you think** | A reusable mental model, judgment, and the habit of checking | — |

Without internal models, a person cannot question an AI, tell when it is smoothly wrong, or form a worthwhile question of their own. Why Next? is built for the second kind.

## Three design pillars

Every new topic and interactive lab should serve at least one pillar clearly, and flagships should usually serve more than one.

### 1. Foundational mental models

First-principles understanding of maths, science, language, and systems through **interactive manipulation and reasoning**, not memorisation.

Concretely for lessons and labs:

- The learner can change a variable, break a mechanism, or rebuild a representation, and see what must follow.
- The key idea is a model they can reuse on a new example, not a fact they can only recite.
- Predictions come before reveals: the lab disproves a tempting wrong idea.

Examples already in the graph: high vs low sounds (pitch is not loudness); rusting needs iron, water and air; balance and inverse operations; sealed mass that stays when atoms rearrange.

### 2. Epistemic independence

Habits for testing claims, spotting plausible-sounding wrong answers (including smooth AI errors), calibrating uncertainty, and **thinking before outsourcing** to a tool.

Concretely for lessons and labs:

- The learner says how sure they are, then checks; "not sure yet" is useful, not a failure.
- Wrong options look fluent; feedback names the specific slip.
- Where age-appropriate, the lesson asks whether an answer (from a peer, a book, or a tool) should be trusted, and how to check it.

Examples already in the graph: "Sure or not sure yet?"; "Will it happen? Will, might or won't"; "Knowing what you don't know"; "Using help wisely, including AI tools".

### 3. Agency, taste, and human friction

Deciding what is worth caring about and building; working through failure, competition, disagreement, and collaboration; cultivating purpose beyond routine intellectual output.

Concretely for lessons and labs:

- The learner makes a choice that has a cost, a trade-off, or a social consequence, not only a right answer.
- Failure, waiting, repair, and fair disagreement are part of the mechanism, not side notes.
- The kitchen-table prompt asks the family to do something together that a worksheet cannot fake.

Examples already in the graph: "Excuse me: wait for a gap, or tell right now"; turn-taking and fair choosing; deliberate practice and long projects for older bands.

## Where to draw the line

Worth hundreds of hours (new topics, flagship labs, kitchen-table prompts):

- Models that transfer: conservation, rate, structure ↔ property, cause before effect, fair test, representation vs thing represented.
- Checks on fluency: confidence vs correctness, "sounds right but…", when to ask / look up / refuse a tool's answer.
- Human work machines do not replace: taste, care, collaboration under friction, repair after failure, choosing what matters.

Deprioritise (do not invent new flagship work for these on their own):

- School-syllabus rote topics whose only job is exam coverage or list-memorisation, when a starter lesson already covers the recall.
- Labs that are click-through trivia, label-swaps of an existing flagship, or animations the learner cannot break or verify.
- Topics that overlap an existing lesson on the same mechanism (the contrast / overlap check in young waves still applies).

Syllabus alignment still matters for discoverability and standards tags. It is not, by itself, a reason to spend a flagship slot.

## North Star Test (checklist)

Run this when proposing a **new topic** or a **flagship lab**. Score honestly in the brief or review notes. A topic that fails the first two rows should not be hand-queued ahead of stronger work.

| # | Question | Pass looks like |
|---|---|---|
| 1 | **Reusable model?** | After the lesson, the learner can explain the idea on a new example without the same wording. |
| 2 | **Lab tests a mechanism?** | The learner can change, break, or verify something (a variable, a claim, a representation), not only click through trivia. |
| 3 | **Tempting wrong idea?** | At least one prediction or challenge option is fluent and wrong; the lab or feedback disproves it. |
| 4 | **Epistemic move (when it fits)?** | The learner checks a claim, rates certainty, or judges a source/tool, at an age-appropriate grain. |
| 5 | **Agency / taste / friction (when it fits)?** | There is a real choice, trade-off, repair, or social judgment — not only a correct button. |
| 6 | **Not rote-for-its-own-sake?** | The topic is not queued only because a syllabus lists it; a starter or existing lesson already covers pure recall. |
| 7 | **Contrast clean?** | Checked against existing titles, key ideas, kid text and labs: it does not re-teach the same mechanism under a new name. |

Pillars 4 and 5 are "when it fits": a pure mechanism lab can pass without a social beat, and a Personal & Social topic can pass without a science mechanism. Rows 1, 2, 6 and 7 apply to almost every new flagship.

This checklist does **not** replace or weaken: the 2-of-3 ages-2–11 mix (`scripts/pipeline/rank.cjs`), the contrast/overlap write-up in young waves, the missing-vector cap (30), `scripts/gather_and_check.py`, `npm run eval:holdout`, or `scripts/check_invariants.py`.

## High-priority directions (especially ages 2–11)

Respect the age-mix rule: at least 2 of every 3 flagship picks are ages 2–11. Prefer new young topics that are North Star–strong, not merely young.

### Core subjects (Maths, Science, English)

| Direction | Ages (rough) | Why it is North Star | Seed examples (exist or nearby) |
|---|---|---|---|
| Quantity, fair share, and "how many more" | 2–7 | Conservation and comparison models before algorithms | Matching groups; half of a set; will / might / won't |
| Mechanism before vocabulary | 4–11 | Cause visible in a lab; words label what was seen | High vs low sounds; rusting; sealed mass |
| Representation vs thing | 5–11 | Maps, graphs, symbols are models you can misuse | Journey graphs; symbols on counters; classification keys |
| Fluent-but-wrong language | 5–11 | Spot a sentence that sounds fine and is false or ambiguous | Context clues; commas that change meaning; standard vs local forms |

### Learning to Learn

| Direction | Ages (rough) | Why it is North Star | Seed examples |
|---|---|---|---|
| Sure / not sure yet → check | 5–9 | Earliest calibration | Sure or not sure yet?; guess then check |
| Plan a tiny test | 6–11 | Epistemic independence without jargon | Try an idea with an example and a non-example |
| Help that teaches vs help that replaces | 9–11, then teens | Bridge to "Using help wisely, including AI tools" | Ask for a hint, then finish alone; check a given answer |
| Focus and repair after a miss | 7–11 | Agency under friction | One hard bit, try again; phone away for a short block |

### Personal & Social

| Direction | Ages (rough) | Why it is North Star | Seed examples |
|---|---|---|---|
| Urgent vs can-wait | 4–7 | Judgment under social friction | Excuse me: wait for a gap, or tell right now |
| Fair choosing and repair | 4–9 | Collaboration, disagreement, making it right | Voting in a small group; saying sorry that fixes something |
| Care and taste | 5–11 | What is worth protecting or making well | Looking after a shared thing; choosing what to finish |
| Safe body / plant / screen rules as models | 3–8 | Rules tied to a mechanism (choking, poison, attention), not a list to recite | Existing safety topics; prefer mechanism + judgment over slogans |

When two young candidates are otherwise equal on the ranker, prefer the one that strengthens a pillar the recent queue is thin on (often Learning to Learn or Personal & Social epistemic/agency beats after a run of pure mechanism labs).

## How this fits the builder loop

1. Read this file and [`learn/pipeline/RUBRIC.md`](../learn/pipeline/RUBRIC.md).
2. `python3 scripts/gather_and_check.py` for queue, age-mix, vectors, validators, offline Guide eval, and invariants.
3. Choose or author a topic that passes the North Star Test; keep the age-mix and contrast checks.
4. Build the flagship so the lab earns rows 1–3 of the Test, then clear the automatic gates and 9/10 review.
5. Before changing prompts or rubric thresholds, `npm run eval:holdout`.
