# Premium Product Direction — Learn English

Status: implementation direction for the current product. This document distinguishes shipped capabilities from future curriculum targets.

## Product promise

Help Persian-speaking learners build usable English from absolute beginner foundations through advanced communication. The product should feel calm, polished, encouraging, and credible from the first screen. It must teach transferable ability, not just completed cards, streaks, or memorised phrases.

## Experience principles

- One primary action per screen; remove competing calls to action.
- Short, purposeful sessions (usually 3–7 minutes), with visible outcomes.
- Strong typography, generous spacing, clear contrast, and large touch targets.
- Persian explanations must remain readable; English examples use explicit left-to-right layout.
- Support Telegram theme colours, light/dark modes, narrow Android screens, safe areas, and reduced motion.
- Use subtle motion and depth only when they clarify hierarchy.
- No visual imitation of another product. Use established interaction patterns as inspiration.

## Visual direction

Editorial learning studio:
- Deep ink / midnight blue for focused learning surfaces.
- Warm ivory / quiet neutral surfaces for reading.
- Restrained cobalt for primary actions and progress.
- Soft gold as a small achievement accent, not as decoration everywhere.
- Rounded but controlled geometry; consistent 14–22px radii.
- Clear hierarchy: lesson goal → English example → Persian meaning → audio → action.
- Home priority: welcome → continue learning → course progress → daily goal. Do not add a wall of statistics.

## Learning-system inspiration

Combine useful teaching practices rather than claiming that any country has one uniform method:

### Structured foundations (inspired by practices often used in East Asian language education)
- Deliberate phonological awareness and sound-letter relationships.
- Consistent retrieval practice and cumulative review.
- Clear progression, repetition with variation, and frequent formative checks.

### Active communication (inspired by communicative and project-based approaches common in US classrooms)
- Learners use new language to solve small real-life tasks.
- Encourage original sentence construction, role-play, and expressing preferences.
- Assess transfer to unfamiliar examples, not just recall of a model answer.

### Language accuracy and literacy (inspired by UK English-language teaching traditions)
- Build reading, writing, listening, and speaking together.
- Teach grammar in meaningful contexts and explain common errors.
- Expose learners to clear British and international English audio; later add accent comparison without treating one accent as universally correct.

These are design inspirations, not stereotypes or claims that all schools in a country teach identically.

## Eight connected learning strands

1. Pronunciation and sound awareness: letter-sound links, phonemes, stress, rhythm, intonation.
2. Reading and comprehension: decoding, fluency, gist, detail, inference.
3. Writing and spelling: letter formation/recognition, words, sentences, paragraphs, extended writing.
4. Vocabulary and meaning: high-frequency words, collocations, word families, contextual use.
5. Grammar and language logic: word order, parts of speech, tense, questions, negation, clauses, register.
6. Listening and comprehension: sound discrimination, connected speech, gist, detail, varied speakers.
7. Speaking and interaction: repetition, guided response, role-play, spontaneous communication.
8. Thinking in English: gradually reduce translation dependence through images, context, paraphrase, and direct retrieval.

Each strand needs teachable outcomes and observable evidence. Do not show a skill score until the backend records enough relevant evidence.

## CEFR journey and publication gates

Pre-A1 is a foundation track, not a formal CEFR level. The long-term path is A1, A2, B1, B2, C1, C2.

- Pre-A1: alphabet and sound awareness, basic words, greetings, simple classroom and personal phrases.
- A1: familiar expressions, basic personal information, simple questions and short exchanges.
- A2: routine tasks, shopping, travel, immediate needs, short descriptions.
- B1: connected speech about experiences, plans, reasons, and familiar topics.
- B2: independent interaction, extended texts, argument and nuanced explanation.
- C1: flexible, precise communication in academic, professional, and social contexts.
- C2: highly flexible comprehension and expression across complex contexts.

A level is not publishable because its label exists in a selector. Publish only after:
1. A mapped curriculum with distinct, sequenced learning outcomes.
2. Complete lesson stages, reviewed bilingual support, and approved audio where listening is required.
3. Fresh assessments covering the intended skills and transfer to new contexts.
4. Server-enforced prerequisites, scoring, retakes, and progress persistence.
5. Automated tests for coverage, answer validation, unlock rules, and regressions.
6. Human review of language quality and accessibility.

Current repository inventory at the start of this work: 4 Pre-A1 lessons and 6 A1 lessons. A2–C2 are future curriculum targets and must remain unavailable until they pass the publication gates.

## Standard short lesson loop

1. Discover one measurable outcome in a real situation.
2. Understand a small language concept.
3. Listen to natural, reviewed audio.
4. Practise with guided recognition and construction.
5. Produce an original response.
6. Test with fresh items and a new context.
7. Receive corrective feedback and a targeted review item.

XP and streaks may encourage consistency but never certify proficiency. Track listening, reading, writing, and speaking evidence separately when reliable assessment exists.

## Delivery sequence

1. Visual foundation and first-launch/home experience.
2. Consistent lesson, path, review, progress, and profile patterns.
3. Curriculum audit and A1 completion before expanding to A2.
4. Placement and assessment validity.
5. A2 → B1 → B2 → C1 → C2, released only when quality gates pass.

## Technical constraints

- Keep the current React + Vite + Telegram Serverless architecture unless evidence shows it blocks the product.
- Preserve existing user progress, XP, lesson IDs, and server-side answer keys.
- No paid AI API or required VPS.
- Keep the frontend lightweight and test on low-end Android devices and Telegram WebView.
- Deploy and database migrations remain separate operations.
