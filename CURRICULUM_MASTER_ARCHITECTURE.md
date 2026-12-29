# Learn English — Curriculum Master Architecture

Status: implementation baseline; published content includes Pre-A1, A1, and initial B1/B2 sequences.
Product: Learn English Telegram Mini App.
Audience: Persian-speaking learners starting from zero; content remains useful to other learners.

## 1. Non-negotiable learning principles

1. Teach communicative ability, not lesson completion, streaks, or XP.
2. Every lesson has observable outcomes, prerequisites, examples, guided practice, independent production, a separate assessment, feedback, and review.
3. Build from sound awareness and decoding toward words, sentences, connected text, and real communication.
4. Use Persian as a clear teaching scaffold at beginner levels; gradually reduce translation only when comprehension evidence supports it.
5. Keep English examples, Persian meaning, and approximate Persian pronunciation visually distinct. Audio is the source of truth for pronunciation; transliteration is only an approximation.
6. Recycle vocabulary and structures across listening, reading, speaking, and writing.
7. Do not publish a level or advertise a time-to-fluency promise until the content and assessment evidence exist.
8. Progression and mastery decisions are server-authoritative. XP and streaks are motivational only.

## 2. International alignment

- CEFR: define outcomes as what a learner can understand, produce, interact with, and mediate in real contexts. Use CEFR levels as proficiency descriptors, not as a lesson-counting system.
- ACTFL: include interpretive, interpersonal, and presentational communication tasks.
- UNESCO principles: make instruction understandable, inclusive, culturally relevant, and respectful of learners' existing languages.
- Systematic phonics: explicitly connect graphemes and phonemes, teach blending and segmenting, and move from controlled decoding to connected reading.
- Paul Nation's Four Strands: balance meaning-focused input, meaning-focused output, language-focused learning, and fluency development across the course.
- Retrieval and spacing: require learners to retrieve previously taught language over expanding intervals and revisit weak items after errors.
- Extensive reading/listening: progressively add comprehensible connected material rather than relying only on isolated flashcards.

These frameworks inform the design; they are not claims that one national curriculum or method is universally optimal.

## 3. Stable skill map

The product tracks evidence across eight connected domains:
1. Pronunciation and phonological awareness.
2. Reading and reading comprehension.
3. Writing and spelling.
4. Vocabulary and meaning in context.
5. Language structure and grammar.
6. Listening comprehension.
7. Speaking and interaction.
8. Direct processing in English, with translation reduced gradually.

Each activity may contribute evidence to more than one domain, but the dashboard must not award a skill score without a relevant assessment event.

## 4. CEFR progression

- Pre-A1: alphabet recognition, letter-sound awareness, basic phonics, familiar words, classroom/survival language, very short supported exchanges.
- A1: familiar everyday expressions, simple personal information, basic questions and answers, short predictable texts.
- A2: routine exchanges, everyday needs, simple descriptions and past/future references.
- B1: independent communication on familiar topics, experiences, plans, reasons, and connected texts.
- B2: more fluent interaction, argument and explanation, and increasingly complex texts.
- C1: flexible, precise use across social, academic, and professional contexts.
- C2: nuanced comprehension and expression across demanding contexts.

A level is earned through demonstrated performance across relevant skills, not by finishing a fixed number of lessons.

## 5. Lesson contract

Every published lesson must include:
- learner-facing title and one measurable outcome;
- level, sequence order, prerequisites, and realistic duration;
- concise explanation in Persian and English as appropriate;
- contextual examples with meaning and reviewed pronunciation guidance;
- listening material where listening is an outcome;
- guided practice with explanatory feedback;
- an independent production task;
- a separately authored server-side assessment with fresh or rotated items;
- a review plan for vocabulary, phrases, and errors;
- tests that verify content coverage, answer-key privacy, scoring, and unlocking.

The learner-facing flow remains: Learn → Examples → Listen → Practice → Create → Test → Review.

## 6. Balanced course design

Across a unit, balance four strands:
- Meaning-focused input: understandable listening and reading.
- Meaning-focused output: speaking, writing, and interaction that communicate a message.
- Language-focused learning: explicit work on sounds, spelling, vocabulary, and grammar.
- Fluency development: repeated use of familiar language with increasing ease.

Do not force all four strands into every tiny lesson if that overloads a beginner; balance them across a short sequence and unit.

## 7. Beginner sequence — published implementation

### Pre-A1 foundation
1. Alphabet knowledge: uppercase/lowercase, letter names, vowel-letter awareness.
2. Letter-sound connection and initial blending: common consonants, short vowels, CVC words.
3. Greetings and basic social language.
4. Personal introductions and essential personal information.
5. Subject pronouns and be-verb patterns in context.
6. Short-vowel discrimination and CVC decoding: map, men, sit, hot, sun.
7. Common digraphs and initial consonant blends: sh, ch, th, st, fl.

Teaching boundary: alphabet knowledge, phonemic awareness and phonics are distinct. A letter name is not a phoneme; two-letter digraphs may represent one sound, while blends preserve multiple sounds. The course begins simple listening and speaking exchanges alongside decoding rather than postponing communication until phonics is complete.

### A1 beginner
1. Basic sentence word order.
2. Daily routines and present simple.
3. Questions and negatives with do/does.
4. Objects, articles, plurals and demonstratives.
5. Family and possessives.
6. Home and location.
7. Finished past events with regular and common irregular verbs.
8. Future intentions and polite requests.

### Intermediate B1 — published pilot sequence
1. Life experiences: past simple vs present perfect.
2. Opinions and reasons: because, for example, although, however.
3. Everyday problem-solving: clarification, advice and suggestions.
4. Goals and future plans: intention, arrangement and prediction.

### Upper-intermediate B2 — published pilot sequence
1. Balanced arguments: claims, evidence, concessions and counterarguments.
2. Complex possibilities: second and third conditionals.
3. Objective reporting: passive structures and attribution.
4. Synthesis: summarising, comparing and connecting findings.

The B1/B2 content is a first published sequence, not a claim that the entire CEFR level is covered. Each level needs additional units, varied authentic input, calibrated performance tasks and human content review before being described as a complete CEFR course.

## 8. Assessment and mastery

- Practice is formative; the assessment is separate.
- Assessments should sample more than recognition: include listening/reading comprehension and learner production as appropriate.
- Use unseen or rotated items where possible.
- Provide actionable feedback and targeted retries.
- Track listening, reading, writing, pronunciation, vocabulary/grammar, and speaking evidence separately.
- A proposed 80% threshold may be used for a lesson pilot, but calibrate item difficulty and production rubrics before treating it as a universal proficiency rule.
- Never infer speaking ability from multiple-choice questions or pronunciation mastery from a letter-name quiz.

## 9. Review and memory

Schedule retrieval of vocabulary, phrases, sounds, and structures after learning. Use performance to adjust intervals. Wrong answers should create targeted review items; correct answers should still be revisited later. Do not equate opening a lesson or replaying audio with mastery.

## 10. Product and release gates

A curriculum unit is not complete until:
- all required lesson stages exist;
- examples and translations have been reviewed;
- audio exists for required listening outcomes and has been checked;
- independent production and separate assessment are implemented server-side;
- answer keys are never sent to the client;
- locked lessons cannot be completed through forged requests;
- automated tests and production build pass;
- mobile Telegram WebView playback and layout are checked.

## 11. Time-based programs

A 40–50 day program may be offered as a guided foundation challenge with realistic daily practice and checkpoints. It must not promise full English fluency or guaranteed CEFR attainment in that period. The learner continues into the appropriate CEFR pathway based on demonstrated ability.
