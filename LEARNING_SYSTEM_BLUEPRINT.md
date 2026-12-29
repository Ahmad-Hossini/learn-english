# Learning System Blueprint

Status: evolving product and engineering specification. Initial Pre-A1/A1 plus B1/B2 lesson sequences are now authored; complete CEFR coverage and calibrated proficiency assessment are not yet claimed.
Target branch: feat/premium-learning-experience
Scope: English learning from Pre-A1 foundations through CEFR C2.

## Product principle

Teach learners to communicate and transfer knowledge to unfamiliar contexts. Do not equate XP, streaks, lesson completion, or memorized answers with language proficiency.

## Learning journey

- Pre-A1 foundations (optional onboarding, not a formal CEFR level): alphabet, sound-letter relationships, basic classroom language, and survival phrases.
- A1, A2, B1, B2, C1, C2: publish only levels whose curriculum, assessment, audio, and acceptance tests are complete.
- Each level contains units; each unit contains sequenced lessons and a unit mastery assessment.
- A placement assessment may recommend a starting point, but it must not silently mark prior lessons complete. Learners can choose to start earlier.

## First-launch onboarding and starting level

- On the first launch, show a clear level-choice screen before opening the learning path.
- Offer learner-friendly choices mapped to CEFR: Absolute beginner (Pre-A1: alphabet, sounds, first words); Beginner (A1-A2); Intermediate (B1-B2); Advanced (C1-C2); and "I'm not sure — help me find my level".
- Explain each choice with plain-language examples of what the learner can already do. Do not expose CEFR labels without explanation.
- After a learner chooses, offer a short adaptive placement check to recommend the most suitable starting point. The learner may skip it and begin at the chosen track.
- Treat self-selection as a starting preference, not verified proficiency. Store the selected preference separately from assessed proficiency.
- Placement results recommend a starting lesson or level; they do not automatically mark earlier lessons or exams as passed.
- Let learners change their target level later from profile/settings. Warn that changing level changes the learning path, but never delete prior progress.
- If the learner chooses an unavailable level, explain honestly and offer the nearest published content. Never display empty A2-C2 tracks as if they were ready.
- For absolute beginners, provide a Pre-A1 foundation course before A1. Alphabet and phonics should be taught with sound, letter recognition, listening, and simple word practice—not only letter names.
- Persist onboarding completion and selected starting preference server-side so returning learners do not repeat setup.

## Lesson learning loop

1. State a measurable "can do" objective and a real-world situation.
2. Teach a small concept in context: explanation, examples, vocabulary, grammar pattern, and common mistakes.
3. Model authentic usage with human-recorded audio where listening is required.
4. Guided practice: recognition, matching, multiple choice, gap fill, word order, translation where pedagogically useful.
5. Productive practice: construct a new sentence, short response, or dialogue turn.
6. Retrieval check with fresh items not copied from the teaching examples.
7. Give corrective feedback that explains the reason, not just the expected answer.
8. Schedule weak items for spaced review.
9. Unlock the next lesson only when the server confirms the lesson assessment has been passed.

## Assessment and unlock policy

- Lesson assessment is separate from practice attempts and uses a fresh, server-selected item set.
- Initial policy proposal: 80% overall, with no required skill below 60%, on a short assessment of at least 5 scored items. Validate thresholds with pilot data before treating them as permanent.
- Retakes are allowed after targeted remediation; use a different item set and do not award repeat XP for the same first-pass exercise.
- Unit assessment samples the unit's objectives and includes transfer tasks. Passing it unlocks the next unit.
- Level completion requires a cumulative assessment across the level, not just a collection of lesson checkmarks.
- The backend is authoritative. The client must never unlock lessons, submit scores, or choose the correct answers.
- Reopening completed lessons and review sessions remain available; review must not be confused with forward progression.

## Skill model

Track separate evidence for listening, reading, writing, and speaking, plus supporting grammar and vocabulary knowledge. Show skill-level confidence and recent evidence, not only one aggregate score.

- Listening: real audio, varied speakers/speeds where available, comprehension questions.
- Reading: short contextual texts, gist and detail questions, inference at higher levels.
- Writing: sentence construction at lower levels; paragraphs, summaries, and argumentation at higher levels.
- Speaking: guided repetition and role-play first; add speech scoring only when an appropriate speech-recognition service and privacy policy are in place.
- Grammar and vocabulary are taught in context and assessed through meaningful use.

## Adaptive review

Store item-level outcomes, error categories, last practice time, next due time, consecutive successful retrievals, and mastery estimate. Schedule reviews using performance and forgetting risk. A wrong answer should trigger an explanation and a targeted follow-up; a correct answer after repeated failure should not instantly imply mastery.

## Data and API architecture

- Keep lesson answer keys and assessment item banks server-side.
- Return only public lesson content from getLessons.
- Add a server-side lesson access resolver used by both getLessons and submitExercise.
- Persist assessment attempts and results server-side with unique attempt identifiers and idempotent submission handling.
- Store unlock state as a derived result of passed assessments where possible; if materialized, update it atomically with the assessment result.
- Add schema changes only after inspecting the live migration plan. Do not run migrations as part of a code push.
- Preserve existing user XP and progress; XP is motivation metadata, never the source of truth for mastery.
- Use stable content IDs and content versions so curriculum edits do not corrupt historical results.

## Required implementation phases

### Phase 0 — Baseline and data safety
- Verify the deployed schema and run a migration dry-run.
- Confirm existing user counts/data shape, XP totals, progress rows, and deployed code revision where platform tools permit.
- Apply only reviewed additive migrations; no destructive changes.
- Test XP ledger initialization, retries, and concurrent requests against SQLite-compatible integration tests.

### Phase 1 — Progression foundation
- Implement server-enforced lesson prerequisites and locked/unlocked state.
- Make the UI clearly show completed, current, locked, and reviewable lessons.
- Reject direct calls to submit exercises for locked lessons.
- Add tests for first lesson, previous-lesson completion, forged client requests, and concurrent submissions.

### Phase 2 — Assessment engine
- Add server-side lesson assessments with fresh question selection, scoring, retakes, and idempotency.
- Unlock the next lesson only after a persisted passing result.
- Add unit exams and unit-level unlock rules.
- Keep practice completion separate from assessment pass state.

### Phase 3 — Complete A1 curriculum
- Author and review 8 units / 24 lessons / at least 144 meaningful exercises.
- Include listening audio, productive tasks, explanations, bilingual instructions, and unit assessments.
- Validate coverage against A1 "can do" outcomes before publishing.

### Phase 4 — A2 and B1
- Publish level content only after the same completeness and assessment gates pass.
- Add longer dialogues, real-world tasks, reading and writing progression.

### Phase 5 — B2, C1, C2
- Add complex texts, nuanced vocabulary, extended writing, debate, academic/professional contexts, and advanced listening.
- Use human review and calibrated assessment for high-level claims.

### Phase 6 — Personalization
- Add placement testing, adaptive difficulty, skill diagnostics, spaced review, and personalized revision plans.
- Add speaking assessment only after validating recognition accuracy across diverse accents.

## Current repository findings (2026-12-18)

- The published content catalogue currently contains three A1 lessons only.
- A2-C2 are listed as possible levels, but there is no authored content for them.
- getLessons currently returns the selected level's public lessons without per-user lock state.
- The client currently renders every returned lesson as open; openLesson has no lock guard.
- submitExercise currently validates that an exercise exists, but does not enforce a lesson prerequisite.
- There is no separate lesson exam or unit exam endpoint/schema in the inspected code.
- getPublicLessons strips acceptedAnswers, and answer evaluation is server-side; preserve this boundary.
- The merged XP integrity change adds exercise_rewards and xp_baselines. The repository README says schema deployment and database migration are separate operations.

## Acceptance criteria before claiming a level is complete

- Curriculum objectives mapped to CEFR descriptors.
- Every lesson has authored instruction, examples, exercises, feedback, and appropriate audio.
- Assessment uses unseen or appropriately rotated items and tests transfer, not memorization.
- Server enforces prerequisites and persists assessment outcomes.
- User progress survives refresh, retries, and concurrent submissions.
- Answer keys never appear in client responses.
- Unit and level assessments cover all required skills.
- Automated tests, build, and a real Telegram Mini App smoke test pass.
- Human content review is complete.


## Curriculum expansion implementation note (2026-12-29)

The repository now contains:
- Pre-A1: 7 lessons, including alphabet, letter-sound blending, short-vowel discrimination, and digraph/blend recognition.
- A1: 8 lessons, adding past events and future plans/polite requests.
- B1: 4 initial lessons on experiences, supported opinions, problem-solving, and future plans.
- B2: 4 initial lessons on argumentation, conditionals, objective reporting, and synthesis.

Every new lesson has bilingual instruction, examples, vocabulary, guided exercises, a server-side independent Create task, and a separate assessment bank. The public lesson endpoint must continue stripping answer keys. These are initial course sequences, not complete CEFR syllabi; further units, listening assets, speaking/writing performance rubrics, item calibration and learner pilots remain release requirements.
