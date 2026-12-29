# Product Design, Persian UX, and Audio Blueprint

Status: product/design/engineering specification only. No UI, backend, database, or deployment changes are implied by this document.
Target branch: feat/premium-learning-experience
Repository: Ahmad-Hossini/learn-english
Date: 2026-12-18

## 1. Product direction

Build a complete English-learning journey from Pre-A1 foundations through CEFR C2. The product should teach usable communication, not merely maximize streaks, XP, or time spent in the app.

Product principles:
- Every lesson has a clear learning outcome and a real-life context.
- Teach, model, practise, retrieve, explain errors, and review.
- Keep the interface calm, readable, encouraging, and mobile-first.
- Do not expose unavailable levels or pretend incomplete content is ready.
- Treat XP and streaks as motivation signals, never as proof of proficiency.
- The backend remains authoritative for progress, assessment, and unlocking.

## 2. UX lessons from established language-learning products

Use established patterns as inspiration, not as a visual or content copy:
- Duolingo: short learning sessions, clear next action, visible progress, habit support, frequent feedback.
- Babbel: practical dialogues, structured explanations, real-world situations, grammar in context.
- Busuu: CEFR-aligned learning paths, explicit goals, review, and productive language use.
- ELSA Speak / Speak: focused pronunciation practice, listening and speaking loops, specific feedback.
- Memrise: useful phrases, repeated exposure, spaced retrieval, and authentic speech examples.

Our combined learning loop:
1. Show a practical goal: what the learner will be able to say or understand.
2. Explain one small concept in context.
3. Show one or more natural examples with audio.
4. Practise with guided tasks.
5. Ask the learner to produce a new answer.
6. Test with fresh items.
7. Explain mistakes and give a targeted retry.
8. Schedule difficult items for review.
9. Unlock the next lesson only after server-verified completion.

## 3. Information architecture

Primary navigation:
- Home: continue learning, daily goal, next recommended activity.
- Learn: level → unit → lesson path, with completed/current/locked states.
- Review: due vocabulary, phrases, and concepts based on learner errors.
- Progress: learning time, completed lessons, XP, streak, and separate skill evidence.
- Profile: selected level, interface language, audio preferences, and account settings.

Home screen priority:
1. Continue learning (one obvious primary action).
2. Today's goal and progress.
3. Recommended review.
4. Recent achievement or useful encouragement.

Avoid filling the home screen with too many equal-weight cards.

## 4. First-launch and level selection

Learner-facing tracks:
- Absolute beginner: Pre-A1 foundations (alphabet, letter sounds, first words).
- Beginner: published A1/A2 content.
- Intermediate: published B1/B2 content.
- Advanced: published C1/C2 content.
- Not sure: placement assessment when it is genuinely ready.

Rules:
- Show only tracks with published, complete content.
- Explain the meaning of each level in plain language.
- Selection is a preferred starting point, not verified proficiency.
- Placement assessment recommends a starting point; it must not silently mark previous lessons as passed.
- Let learners change their target later without deleting historical progress.
- Persist onboarding completion and selected preference on the server.
- Do not advertise a placement test until its question bank and validation are ready.

Current repository reality (2026-12-18): only three A1 lessons are published. Do not present A2-C2 or Pre-A1 as available courses until their content is complete.

## 5. Persian-first readability and bilingual lesson presentation

Persian is a primary teaching aid for the initial audience and must not be visually secondary or tiny.

Typography requirements:
- Persian translations and explanations must be visibly larger than secondary metadata.
- Use a Persian-capable font with appropriate line height and right-to-left layout.
- Keep English source text clearly separated and left-to-right.
- Avoid putting a long English sentence and its Persian translation in one crowded line.
- Use strong contrast and comfortable touch targets.
- Test on narrow Android screens and Telegram Mini App webviews.

Recommended hierarchy for each example:
1. English sentence: prominent, readable, left-to-right.
2. Persian meaning: prominent and immediately below the English.
3. Persian-script pronunciation guide: readable but visually secondary to the meaning.
4. Audio controls: obvious play/replay action.
5. Optional word-by-word breakdown after the learner opens it.

Example content record:
- English: "I am learning English."
- Persian meaning: "من در حال یادگیری انگلیسی هستم."
- Approximate Persian pronunciation: "آی اَم لِرنینگ اِنگلیش"
- Audio: a reviewed MP3 for the exact English sentence.
- Optional IPA: stored separately when pedagogically useful.

Pronunciation guidance:
- Provide a Persian-script approximation for every core English example sentence and target phrase, as requested by the product owner.
- Label it clearly as an approximate guide, not exact phonetics.
- Keep the original English audio as the source of truth.
- Do not generate Persian transliterations blindly at runtime. Draft them with tooling if useful, then review and correct them.
- Use IPA selectively for difficult sounds; do not overwhelm absolute beginners.

## 6. Audio strategy: text-to-speech and recorded speech

### 6.1 Recommended production model

Use pre-generated, reviewed audio files for published curriculum content.

Pipeline:
1. Curriculum author writes the exact English phrase or sentence.
2. Audio job sends the text (or SSML) to a TTS provider.
3. Provider returns audio bytes, for example MP3.
4. Store the file in object storage or a stable media bucket.
5. Save its URL, voice, accent, speed, content version, and review status in the content record.
6. A reviewer listens for pronunciation, stress, pauses, and naturalness.
7. Publish only approved audio.
8. The Mini App downloads/streams the prepared file when the learner taps play.

Why pre-generate:
- Playback starts quickly and is consistent across devices.
- The app does not expose provider credentials.
- Repeated playback does not trigger a new TTS charge.
- Published lessons retain stable audio even if a provider changes its voice catalogue.
- Audio can be quality-checked before learners hear it.

### 6.2 TTS provider options

Benchmark at least two providers with the same sample sentences before choosing:
- Google Cloud Text-to-Speech.
- Azure AI Speech.
- Optionally a third provider if voice quality or pricing justifies it.

Evaluate:
- Naturalness and clarity for beginner English.
- American and British English availability.
- Pronunciation of contractions, numbers, names, and punctuation.
- Ability to control rate, pitch, and pauses.
- Output quality, latency, usage pricing, licensing, and operational reliability.

Do not choose a provider based only on a marketing demo. Listen to the same 10-20 curriculum sentences from each provider.

### 6.3 SSML

Where supported, SSML can mark pauses, sentence boundaries, abbreviations, and speaking rate. Use it carefully and test it with the selected voice family; support differs between voices.

Example conceptual SSML:
<speak>
  <s>Good morning.</s>
  <break time="500ms"/>
  <s>How are you today?</s>
</speak>

Keep the plain source text alongside SSML so the lesson remains provider-independent.

### 6.4 Browser speech synthesis

The browser Web Speech API may be used as a temporary fallback or for a prototype. Its voice availability and sound depend on the browser and operating system. It is not the canonical audio for published lessons and should not be relied on for consistent accent or quality.

### 6.5 Human-recorded audio

Use human recordings selectively for:
- Important dialogues and role-play.
- Natural multi-speaker conversations.
- Accent exposure and authentic conversational rhythm.
- Content where emotion or pragmatic nuance matters.

TTS is appropriate for scalable sentence-level coverage; human recordings add authenticity where it matters most.

### 6.6 Audio UX

Every relevant sentence/phrase should support:
- Play and replay.
- A clear loading state when needed.
- Playback failure feedback and retry.
- A slower playback option, without changing the displayed text.
- Optional word/phrase replay in later iterations.
- Keyboard and screen-reader accessible controls.

Do not autoplay audio unexpectedly. Let learners control playback.

## 7. Suggested content and audio data model

Each example should be versioned and store fields equivalent to:
- id
- lesson_id
- content_version
- text_en
- translation_fa
- pronunciation_fa
- ipa (optional)
- audio_url
- audio_provider
- voice_id
- accent
- speaking_rate
- audio_status (draft, generated, reviewed, published)
- reviewer_version or review timestamp

Do not put API keys or provider credentials in frontend code or public lesson payloads.

A future audio-generation job should:
- Run outside the learner's request path.
- Be idempotent for a content version and voice configuration.
- Avoid regenerating an unchanged phrase.
- Record failures and support safe retries.
- Never overwrite approved audio without review.

## 8. Suggested technical flow

Authoring/admin side:
- Lesson content is authored and validated.
- A protected server-side job calls the chosen TTS provider.
- The resulting audio is uploaded to storage.
- The lesson record is updated with a stable audio URL and review status.

Learner side:
- getLessons returns only published lesson content and approved audio URLs.
- The React app renders English, Persian meaning, Persian pronunciation, and audio controls.
- The browser plays the approved audio URL using the standard audio element.
- The learner's answer and progress are submitted to server endpoints as before.

Security:
- Never call a paid TTS provider directly from the browser using a secret key.
- Never include provider credentials in Vite environment variables that are bundled into the client.
- Apply quotas and authorization to any future admin audio-generation endpoint.
- Keep answer keys and assessment banks server-side.

## 9. Curriculum structure

- Pre-A1: alphabet, letter sounds, phonics, classroom language, survival phrases, first listening tasks.
- A1/A2: everyday needs, introductions, routines, shopping, directions, simple past/future, basic interactions.
- B1/B2: extended conversations, work/study, opinions, narratives, complex grammar, longer reading and writing.
- C1/C2: nuance, register, argumentation, professional and academic communication, complex authentic material.

Each level contains units; each unit contains sequenced lessons and a unit mastery assessment. Publish a level only after its content, audio, assessment, and tests are ready.

## 10. Assessment, mastery, and review

- Practice exercises are not the same as lesson assessments.
- Assessments use fresh or rotated server-selected questions.
- Server validates every submission and controls unlocks.
- A proposed initial pass threshold is 80% overall with no required skill below 60%, across at least five scored items; pilot and calibrate before fixing policy.
- Retakes should include targeted remediation and fresh items.
- Track listening, reading, writing, and speaking evidence separately.
- Schedule weak vocabulary and concepts for spaced review.
- XP, streaks, and badges motivate; they do not prove mastery.

## 11. Implementation sequence

Phase 0 — Baseline and data safety:
- Verify live schema, data, deployed code, and current user progress.
- Preserve XP and progress.
- Test retries and concurrency.

Phase 1 — Progression foundation:
- Server-side prerequisites and lesson lock states.
- Reject attempts against locked lessons.
- Add tests for forged requests and concurrency.

Phase 2 — Assessment engine:
- Server-side fresh questions, scoring, retakes, idempotency, and unit exams.

Phase 3 — Complete A1:
- Build a complete A1 curriculum with meaningful exercises, reviewed Persian support, approved audio, and unit assessments.
- Do not call A1 complete based on three lessons.

Phase 4 — A2 and B1:
- Publish only when the same quality gates pass.

Phase 5 — B2, C1, C2:
- Add advanced content and human-reviewed assessments.

Phase 6 — Personalization:
- Placement, diagnostics, adaptive review, and later speaking assessment.

Phase 7 — Audio production system:
- Benchmark TTS voices.
- Select a provider based on sample quality, cost, and terms.
- Implement protected generation pipeline, storage, metadata, review, and playback.
- Roll out first to a small A1 pilot before generating the entire catalogue.

## 12. Acceptance criteria

Design:
- Persian text is comfortably readable on Android.
- Every core example has English, Persian meaning, Persian pronunciation guidance, and audio where appropriate.
- RTL/LTR layout is correct.
- Loading, error, and empty states are explicit.

Learning:
- Each lesson has a measurable outcome, contextual teaching, guided practice, productive practice, feedback, and review hooks.
- Assessment uses unseen or rotated items.
- Server enforces prerequisites and persists outcomes.
- User progress survives refresh, retries, and concurrent requests.

Audio:
- Audio belongs to the exact published text and content version.
- Every published audio asset has passed review.
- Playback works in Telegram Mini App on supported Android devices.
- No provider secret is exposed to the client.
- Failures have a graceful retry path.

Release:
- Automated tests and build pass.
- Telegram Mini App smoke test passes.
- Human content and audio review is complete.
- No claim of production readiness without deployment and live verification.

## 13. Out of scope for this document

This document does not implement TTS, generate audio files, change the database, modify UI code, run migrations, push a deployment, or open/merge a pull request. Those are separate implementation steps requiring baseline inspection and validation.


## 11. Approved zero-cost audio decision (supersedes the earlier provider comparison)

The approved implementation uses Piper TTS with the en_US-ljspeech-medium American English voice. The voice is generated locally or in GitHub Actions and published as static WAV assets. Do not use paid TTS APIs, cloud speech generation, API keys, or per-character billing.

The workflow is:
1. Author English phrases in the server-side curriculum and alphabet foundation.
2. Build the complete phrase manifest from lessons, examples, vocabulary, exercise prompts/options, Create/Test prompts, and alphabet practice.
3. Generate one local WAV file per unique phrase with Piper using npm run audio:generate.
4. Verify the complete audio manifest and remove obsolete WAV assets.
5. Commit generated files under public/audio/ and play the static assets in the Telegram Mini App. Learners do not install Piper.

The current implementation and maintainer instructions are in ZERO_COST_AUDIO_DECISION.md and scripts/README-piper-audio.md. The selected LJSpeech model card identifies the underlying dataset as public domain. Persian-script pronunciation remains an approximate guide and must not be presented as exact phonetics.
