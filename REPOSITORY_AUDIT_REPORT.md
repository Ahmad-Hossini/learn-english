# Learn English — Repository Audit Report

**Audit date:** 2026-12-31  
**Audited branch:** `main`  
**Audited commit:** `718783432548211124372329de2945c103d39918`  
**Reference architecture:** `LEARN_ENGLISH_MASTER_PLAN.md` in PR #45 (not yet merged at audit time)  
**Scope:** curriculum catalogue, lesson stages, assessments, learning engine, media/audio, learner navigation, backend endpoints, owner dashboard, tests and CI.  
**Change policy:** this report records findings only. No application source, schema, or deployed content was changed.

## 1. Executive summary

The repository has a working foundation: server-side lesson catalogue and answer keys, a seven-stage lesson flow, server-authoritative lesson unlocking, separate assessment data, a spaced-review engine, a mobile-first React interface, and a substantial set of bundled MP3 files.

However, the current application is **not yet a complete CEFR course or a fully validated teaching product**. The most important gaps are not a need for a new UI redesign. They are:
1. open-ended learner production is graded with narrow exact-answer rules;
2. visual teaching media are not implemented as real images in the main branch;
3. assessment items are static and repeatable;
4. skill labels exist, but skill proficiency is not yet evidenced and measured independently;
5. documentation has drifted from the actual published lesson catalogue;
6. automated CI does not verify media integrity or real Telegram WebView playback.

The correct next step is to repair these foundations in priority order, preserving the existing seven-stage flow where it works.

## 2. Verified repository baseline

### Published lesson catalogue

The canonical catalogue in `tgcloud/lib/content.js`, together with `tgcloud/lib/expandedCurriculum.js`, currently contains:

| Track | Lessons | Status |
|---|---:|---|
| Pre-A1 | 7 | Foundation sequence |
| A1 | 8 | Beginner sequence |
| A2 | 5 | Initial sequence only |
| B1 | 4 | Starter sequence only |
| B2 | 4 | Starter sequence only |
| C1 | 0 | Not published |
| C2 | 0 | Not published |
| **Total** | **28** | **Not a complete CEFR course** |

All 28 lesson IDs have entries in `src/lib/skillMap.js`. The catalogue exposes only levels that actually contain lessons through `getLessons.js`; the constants for C1/C2 do not by themselves publish those levels.

### Main application structure

- Frontend: React 19 + Vite.
- Backend: Telegram Serverless endpoints and SQLite schema.
- Core endpoints: dashboard, lesson catalogue, lesson-stage data, exercise submission, lesson-stage submission, mistakes/review, settings, level selection and owner dashboard.
- Main learner navigation: Home, Learn, Review, Progress and Profile.
- Lesson flow: Learn → Examples → Listen → Practice → Create → Test → Review.
- Answer keys and assessment data are maintained in server-side modules.
- Learning and scoring logic is deterministic JavaScript; the product does not require a paid AI API.

### Media inventory

- The main branch tracks 1,159 MP3 files under `public/audio/`.
- The repository currently has **zero image files** under `public/`.
- A filename comparison against 264 extracted lesson example/vocabulary phrases found matching MP3 paths for all 264 phrases checked. This confirms path coverage for that sample, not recording quality or playback success on every device.
- `scripts/verify-audio-assets.mjs` checks that manifest entries exist, exceed a minimum size and have an MP3 frame header. It does not assess pronunciation quality, transcript accuracy, accent consistency or actual Telegram playback.

### Tests and CI

- 13 Node test files are present.
- Current main-branch CI run #400 completed successfully: `npm ci`, `npm run check`, `npm test`, and `npm run build`.
- The CI workflow does **not** run `npm run audio:manifest` or `npm run audio:verify`.
- Existing tests cover content shape, answer-key privacy, assessment logic, lesson flow, learning-engine rules, skill-map coverage, owner access/analytics and audio filename/pronunciation metadata.
- No browser end-to-end or Telegram WebView playback test was found in the inspected workflow.

## 3. Findings ranked by learner impact

### P1 — Critical learning-quality issues

#### P1.1 — Create tasks reject many valid original answers

**Evidence**
- `tgcloud/lib/assessment.js`: `evaluateCreate()` accepts authored answers by normalized exact match, plus a limited set of regular expressions in `CREATE_RULES`.
- The regular-expression rules cover only selected early Pre-A1 and A1 tasks.
- Many A2, B1 and B2 tasks have only one or two complete sample responses in `acceptedAnswers`.
- The learner-facing Create stage asks the learner to produce their own answer, but the backend does not evaluate a broad range of linguistically valid alternatives.

**Impact**
A learner can produce a correct sentence that differs from the authored samples and still be marked wrong. This contradicts the purpose of independent production and can teach learners to copy sample answers.

**Required correction**
- Add an explicit validation strategy per task: exact answer, constrained pattern, structured response, or rubric-based review.
- For tasks where safe deterministic grading is not possible, do not pretend exact-match grading is an intelligent language assessment. Use a transparent self-check, peer/teacher review, or a clearly limited checklist.
- Add tests for multiple valid alternatives and plausible invalid answers for every task type.
- Keep the expected answer private; feedback may provide an example, not claim it is the only valid sentence.

#### P1.2 — Main-branch visual vocabulary is still emoji-based

**Evidence**
- `src/components/LessonMediaStrip.jsx` maps a limited list of words to emoji and uses 🔎 for unmapped terms.
- The repository has no image assets in `public/`.
- The seven-stage lesson UI renders this component for non-alphabet lessons in the Learn, Examples and Listen stages.

**Impact**
The product promises visual teaching, but most vocabulary cards do not show real, semantically accurate imagery. A search icon is not a teaching image. This is the exact user-visible media gap that prompted the previous report.

**PR #34 status and limitation**
- PR #34 adds a small number of broad Unsplash topic-group images and a browser speech fallback.
- Its image mapping is topic-level rather than a reliable per-word visual catalogue; unmapped items still fall back to emoji/search icon.
- GitHub currently reports PR #34 as open and not mergeable. Its CI run #296 succeeded, but this does not resolve the mergeability or instructional-media gaps.
- Do not treat PR #34 as a complete image solution or merge it without resolving the current mergeability state and reviewing its behaviour.

**Required correction**
Create a curated image manifest with a specific image for each vocabulary concept that needs one, meaningful alt text, a verified source/licence, responsive sizing and an explicit unavailable state. Add a content check that rejects 🔎 or generic emoji as the sole visual for lessons marked as requiring an image.

#### P1.3 — Listen-stage readiness does not verify an audio asset

**Evidence**
- `tgcloud/lib/lessonFlow.js` and `src/components/LessonStageFlow.jsx` decide that Listen is available when an English example string exists.
- `src/components/AudioButton.jsx` in main points to the generated `audioUrl(text)` path and reports an error if playback fails. It has no speech-synthesis fallback in main.
- The audio verifier exists but is not part of the normal CI workflow.
- Audio filename unit tests do not prove that the actual file plays in Telegram WebView.

**Impact**
A lesson may display a Listen stage even when its referenced audio file is missing or cannot play in the target environment. File presence alone also cannot establish intelligibility or transcript accuracy.

**Required correction**
- Derive audio readiness from a verified manifest entry, not merely from a non-empty example string.
- Run manifest generation and audio-file verification in CI.
- Add a test that every required lesson audio reference resolves to a real file.
- Perform a real-device Telegram WebView playback check before release.
- Keep browser speech synthesis clearly labelled as generated fallback speech; do not count it as a verified recording.

### P2 — Major curriculum and assessment gaps

#### P2.1 — Published level coverage is limited

The current 28 lessons are a useful start, but five A2 lessons and four lessons each for B1/B2 do not constitute complete CEFR levels. C1 and C2 are absent. No public product copy should imply full CEFR coverage or a completed course at those levels.

**Required correction**
Use the master plan's level-completion gates. Expand one level at a time, and do not expose an unfinished level as a complete course.

#### P2.2 — Assessment items are static and repeatable

**Evidence**
- `getLessonStageData()` returns the same authored assessment items for a lesson.
- `getAssessmentIds()` returns a fixed list of IDs.
- `submitLessonStage.js` scores the fixed assessment IDs; no item rotation or question-bank selection is visible in this flow.
- The current tests validate the fixed IDs and scoring, not resistance to answer memorisation across retakes.

**Impact**
Learners can memorise the fixed answer sequence rather than demonstrate transfer. The current assessment is a lesson check, not a calibrated proficiency assessment.

**Required correction**
Introduce item pools and deterministic server-side selection per attempt, with adequate coverage and reproducibility for debugging. Add transfer items and productive evidence. Keep the assessment answer keys server-side.

#### P2.3 — Skill focus labels are not skill proficiency evidence

**Evidence**
- `src/lib/skillMap.js` explicitly says its labels describe lesson focus and are not proficiency scores.
- The dashboard returns lesson progress, XP, streak and mistakes; it does not return a validated separate proficiency estimate for listening, speaking, reading and writing.
- A skill label is attached to a lesson, but the system does not yet establish that the learner demonstrated that skill in an appropriate assessment.

**Impact**
The interface can tell the learner what a lesson practises, but cannot yet substantiate a claim such as “your listening is B1”.

**Required correction**
Define evidence events per skill and store only relevant assessment evidence. Show progress as “practice/evidence so far” until enough calibrated evidence exists. Do not infer speaking from multiple-choice answers or listening from reading.

#### P2.4 — Lesson flow has no explicit fluency or transfer stage

The existing seven-stage flow is coherent and should be retained. However, it does not explicitly distinguish:
- comprehension of input;
- noticing language;
- fluency practice with familiar language;
- an unfamiliar real-world task or transfer outcome.

Some lessons contain Create tasks, but their current exact-answer grading weakens the independent-production goal.

**Required correction**
Map the existing seven stages to the master-plan functions and add the missing instructional functions within the existing stages where possible. Do not add navigation clutter or replace the flow solely to match stage names.

#### P2.5 — Practice gate requires every guided exercise to be correct

**Evidence**
- `getStageSubmissionGate()` blocks Create until every guided practice exercise has a correct attempt.
- Retrying is possible, but the learner must achieve 100% on all guided items before proceeding.
- The master plan treats guided-practice thresholds as provisional and calls for targeted remediation.

**Impact**
A single difficult practice item can block the remainder of a lesson, even if the learner understands the overall objective. This makes formative practice behave like a strict mastery gate.

**Required correction**
Review whether guided practice should require all answers correct or whether a lower threshold plus targeted remediation is more appropriate. Keep the final independent assessment as the mastery decision. Validate the policy with learner-pilot data.

### P2 — Product and documentation inconsistencies

#### P2.6 — README and architecture documents disagree with the live catalogue

**Evidence**
- `README.md` says the MVP contains four Pre-A1 and six A1 lessons, and says A2-C2 are future targets.
- The live catalogue contains 7 Pre-A1, 8 A1, 5 A2, 4 B1 and 4 B2 lessons.
- `CURRICULUM_MASTER_ARCHITECTURE.md` and `LEARNING_SYSTEM_BLUEPRINT.md` describe Pre-A1/A1 and initial B1/B2 content but do not consistently describe the current A2 sequence.
- `PRODUCT_DESIGN_AND_AUDIO_BLUEPRINT.md` includes a dated “current repository reality” statement from 2026-12-18 that is now stale.

**Impact**
Contributors can make decisions based on obsolete information, and product claims can diverge from what is actually published.

**Required correction**
After the master plan is adopted, update the README and supporting architecture docs from the canonical catalogue. Add one automated test or generated summary to prevent lesson-count drift.

#### P2.7 — Placement assessment is not implemented

**Evidence**
- Onboarding lets learners select one of the currently available levels.
- The interface includes placement-related explanatory copy, but the inspected flow does not call a placement-assessment endpoint or score a diagnostic.
- The design documents correctly describe placement as future work.

**Impact**
The app currently supports self-selection, not verified placement. These must not be described as equivalent.

**Required correction**
Keep self-selection clearly labelled as a starting preference. Implement a diagnostic only after a validated item bank and skill-specific scoring model exist.

#### P2.8 — Onboarding completion is device-local

**Evidence**
- `finishOnboarding()` stores the completion flag in browser local storage.
- The chosen level is also sent to the server through `setLevel`, but the completion flag itself is not server-persisted in the inspected flow.

**Impact**
A learner may see onboarding again on another device or after local browser data is cleared.

**Required correction**
If persistent onboarding state is required, store it server-side. Otherwise treat the local flag as a convenience and ensure repeat onboarding is harmless.

## 4. Areas that are sound and should be preserved

- Server-side canonical content and separate answer-key catalogue.
- Public lesson payload strips `acceptedAnswers`.
- Server-side lesson unlocking and lesson completion.
- Separate Create + Test mastery rather than completing a lesson from practice alone.
- XP and streaks are not used as proficiency scores.
- Existing review scheduling and mistake classification, subject to additional due-date/timezone tests.
- The seven-stage learner flow; map and extend its instructional functions rather than redesigning it.
- Owner dashboard authorization is checked on the server before analytics queries. Keep this server-side protection and its tests.
- Mobile-first React/Vite architecture and deterministic backend; no paid AI API is required for the core experience.

## 5. Test and release gaps

| Area | Current evidence | Missing validation |
|---|---|---|
| Content schema | Stage and catalogue shape tests | Linguistic review and task validity |
| Answer privacy | Public payload tests | Broader endpoint/security regression tests |
| Assessment | Fixed-bank scoring tests | Rotated items, alternative valid output, calibrated rubrics |
| Audio | Filename and pronunciation metadata tests | CI asset verification and Telegram playback |
| Images | No real image files in main | Image manifest, source/licence and semantic review |
| Skills | Every lesson has mapped focus labels | Separate learner evidence and proficiency estimates |
| UI | Build and component source inspection | Browser E2E and real Telegram WebView checks |
| Release | Main CI is green | Pilot with learners, retention/transfer and accessibility checks |

## 6. Prioritised remediation roadmap

### Stage 1 — Correctness before expansion
1. Replace exact-answer-only Create grading with task-specific validation and transparent rubrics.
2. Build a real image manifest and remove generic search-icon placeholders from image-required lessons.
3. Make Listen availability depend on verified audio assets; add audio verification to CI.
4. Resolve PR #34 separately; do not use it as a substitute for the media architecture.

### Stage 2 — Assessment validity
5. Add assessment item pools and per-attempt selection.
6. Add meaningful transfer tasks and level-specific production rubrics.
7. Revisit the 100% guided-practice gate using a clear remediation policy.

### Stage 3 — Learner evidence and documentation
8. Define skill evidence records and dashboard rules without inventing proficiency scores.
9. Update README and architecture docs to match the canonical catalogue.
10. Clarify self-selected level versus diagnostic placement.

### Stage 4 — Course expansion and validation
11. Complete A2 before claiming A2 coverage.
12. Expand B1/B2 with more listening, reading, speaking, writing and interaction tasks.
13. Design C1/C2 only after earlier levels are coherent and reviewed.
14. Run structured learner pilots and qualified linguistic review before publishing level-completion claims.

## 7. Acceptance criteria for the first remediation increment

The first implementation increment should not add more lessons. It should:
- allow multiple valid learner-generated responses where the task expects original production;
- provide a transparent review path where automated grading is not reliable;
- eliminate 🔎 as a substitute for an instructional image;
- make media availability truthful and verifiable;
- include automated checks for image/audio references;
- preserve existing user progress and the seven-stage flow;
- pass the complete CI suite and a Telegram WebView smoke test.

## 8. Audit limitations

This is a repository-source and CI-evidence audit, not a full live-device usability study. It does not certify:
- the spoken quality or accent of every MP3;
- every image URL or external network condition;
- actual playback on every Telegram/Android version;
- the linguistic correctness of every lesson sentence;
- CEFR proficiency calibration;
- learning gains from a controlled learner study.

Those require manual content review, real-device checks and learner pilots.
