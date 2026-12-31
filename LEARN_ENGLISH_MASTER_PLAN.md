# Learn English — Master Learning & Product Plan

> Status: governing proposal (v1.0)
> Scope: product direction, curriculum architecture, lesson design, assessment, media, release gates, and engineering change control.
> This document is the single source of truth for future curriculum and product work. Existing code and content must be audited against it before being changed.

## 1. Product mission

Build a reliable, mobile-first English-learning application that helps Persian-speaking learners develop the ability to understand and use English in real situations, from Pre-A1 through C2.

The product is not a vocabulary flashcard collection, a lesson-completion game, or a chatbot wrapper. Progress must represent demonstrated language ability. The core learning experience must work without a paid AI API and remain usable on a modest Android phone and inside Telegram WebView.

### Product outcomes

Learners should be able to:
- understand spoken and written messages appropriate to their current level;
- take part in practical conversations and handle communication breakdowns;
- produce meaningful spoken and written messages;
- use vocabulary and grammar accurately enough for the task;
- retain and retrieve previously learned language over time;
- understand what they can do now and what to practise next.

## 2. Non-negotiable design principles

1. **Ability before completion:** a completed screen is not evidence of learning.
2. **Communication before isolated rules:** grammar and vocabulary are taught in context and used to accomplish tasks.
3. **Balanced skills:** listening, speaking, reading, and writing develop together, with pronunciation, vocabulary, grammar, and interaction integrated.
4. **Retrieval and reuse:** learners revisit language after delays and use it in new contexts.
5. **Comprehensible input and meaningful output:** every unit includes understanding and production, not only explanation.
6. **Visible evidence:** feedback, assessment, and progress are tied to observable learner performance.
7. **Accessibility and clarity:** Persian support is available where useful; English exposure increases with level. Text, controls, and audio must work on small screens.
8. **No decorative substitutes:** an emoji or generic icon is not a real instructional image. Browser speech is a fallback, not proof that a recorded audio asset exists.
9. **Stable architecture:** do not change the curriculum direction or redesign the product for isolated preferences. Changes require a documented reason and impact analysis.
10. **Honest claims:** a level or course is not labelled complete until its content, assessment, media, and learner validation gates are met.

## 3. Evidence-informed foundations

The curriculum should be aligned with the **Common European Framework of Reference for Languages (CEFR), including the Companion Volume (2020)**. CEFR is used to describe communicative ability and learning outcomes, not as a simple list of grammar topics.

The design combines:
- CEFR communicative activities, strategies, and illustrative descriptors;
- Paul Nation's Four Strands: meaning-focused input, meaning-focused output, language-focused learning, and fluency development;
- communicative language teaching and task-based language teaching (TBLT);
- backward design: define outcomes first, then evidence/assessment, then learning activities;
- spaced retrieval and repeated encounters for vocabulary and language retention;
- corrective feedback that helps learners notice and repair errors.

The Four Strands are a planning balance across a course, not a rigid 25% timer for every individual lesson. The balance must be reviewed at unit and level scale.

### Core references

- Council of Europe. (2020). *Common European Framework of Reference for Languages: Learning, Teaching, Assessment — Companion Volume.* https://www.coe.int/en/web/common-european-framework-reference-languages
- Nation, I. S. P. (2007). *The four strands.* Innovation in Language Learning and Teaching, 1(1), 2–13. https://doi.org/10.2167/illt039.0
- ACTFL. *World-Readiness Standards for Learning Languages* and *Can-Do Statements.* https://www.actfl.org/
- Cambridge University Press. Research and practitioner resources on task-based language teaching, vocabulary learning, and corrective feedback. https://www.cambridge.org/
- Wiggins, G. & McTighe, J. *Understanding by Design* (backward design framework).

These sources guide design; they do not certify this app. Curriculum quality and level claims require expert review and learner testing.

## 4. CEFR progression map

The app supports Pre-A1, A1, A2, B1, B2, C1, and C2. Each level must have a learner-facing Can-Do profile, a skill map, a coherent syllabus, assessment specifications, and release evidence.

| Level | Main communicative outcome | Example scope (not a complete syllabus) |
|---|---|---|
| Pre-A1 | Recognise and use very familiar words, basic classroom language, and highly supported personal information. | Alphabet and sound awareness, phonics, greetings, names, numbers, objects, simple instructions. |
| A1 | Handle simple everyday exchanges and describe familiar people, places, routines, and needs. | Personal information, family, home, daily routines, food, shopping, time, directions, simple questions and past/future references. |
| A2 | Communicate in routine tasks and describe immediate needs, experiences, and plans in simple connected language. | Travel, transport, services, health, shopping, work/study routines, past experiences, future arrangements, comparisons. |
| B1 | Deal with most familiar situations, narrate experiences, explain opinions and give reasons in connected language. | Stories, work/study, travel, problem-solving, media, culture, opinions, advice, experiences, plans. |
| B2 | Interact with greater fluency and explain viewpoints, compare evidence, and develop clear arguments. | Debate, negotiation, reports, presentations, professional communication, complex texts, conditional and passive forms in context. |
| C1 | Use language flexibly and effectively for academic, professional, and social purposes; produce well-structured detailed discourse. | Critical reading, synthesis, nuanced argument, advanced presentations, formal/informal register, complex writing. |
| C2 | Understand virtually everything encountered and express precise meaning with nuance, control, and appropriate style. | Fine semantic distinctions, idiom, rhetorical effect, style/register, synthesis of demanding sources, high-level professional/academic communication. |

**Important:** the current repository's existing B1/B2 units are a starting slice only. Four lessons per level do not constitute a complete CEFR course. C1/C2 must not be represented as implemented until developed and reviewed.

### Level completion requirements

A level may be marked complete only when:
- its Can-Do outcomes are mapped to lessons and assessment tasks;
- all four skills and relevant supporting competencies are covered;
- lesson sequence moves from supported practice to independent use;
- required audio and visual assets exist and pass validation;
- assessment includes receptive and productive evidence appropriate to the level;
- learners can demonstrate retention and transfer beyond the lesson where language was introduced;
- a qualified reviewer has checked linguistic and pedagogical quality;
- a learner pilot has identified and resolved critical usability and learning issues.

## 5. Skill architecture

Track these dimensions separately:
- Listening
- Speaking
- Reading
- Writing
- Pronunciation / phonological control
- Vocabulary
- Grammar
- Interaction and pragmatic competence

Vocabulary and grammar are enabling resources, not replacements for the four communicative skills. A learner can be strong in reading but weak in listening; one aggregate score must not hide that difference.

For every skill, define:
- target Can-Do statements;
- evidence type;
- current confidence/mastery;
- next recommended practice;
- last successful retrieval and next review date.

Do not infer speaking proficiency from multiple-choice grammar questions. Do not infer listening proficiency from reading transcripts alone.

## 6. Standard unit and lesson architecture

A unit starts with a real communicative goal and ends with a task that demonstrates the goal.

### Required lesson stages

1. **Goal:** state what the learner will be able to do in plain Persian and simple English.
2. **Context / See:** introduce a meaningful situation with an accurate photograph, illustration, dialogue, or short text. The visual must match the target meaning.
3. **Listen:** provide a real, level-appropriate audio model. Let the learner replay it and listen for a specific purpose.
4. **Understand:** check meaning and key details before explaining language.
5. **Notice:** guide the learner to notice useful vocabulary, pronunciation, grammar, or discourse patterns in context.
6. **Guided practice:** move from recognition to controlled use, with hints and corrective feedback.
7. **Fluency practice:** retrieve and use known language with appropriate time/support limits.
8. **Create / perform:** learner produces their own message, response, description, or dialogue.
9. **Real-world task:** complete a communicative outcome (for example, ask for information, describe a problem, make a plan, or summarise a short source).
10. **Check and reflect:** assess the stated objective and show what was successful and what needs work.
11. **Review:** schedule useful items for delayed retrieval and later reuse.

The current seven-stage lesson flow may be retained where it supports these functions. Do not replace working code simply to make stage names match this list. Map existing stages to the requirements during the repository audit.

### Required lesson content contract

Every lesson must define:
- stable lesson ID, CEFR level, unit, sequence, and prerequisites;
- learner-facing objective and Can-Do statement;
- target skills and subskills;
- situation/context and intended communicative outcome;
- vocabulary and language functions;
- grammar focus, when needed, with examples in context;
- pronunciation/listening target, when relevant;
- bilingual explanation strategy and level-appropriate English exposure;
- model input (text and/or verified audio);
- guided practice with answer and feedback specification;
- independent production or task;
- assessment criteria and success evidence;
- review items and scheduling metadata;
- image/audio asset references and accessibility text.

A lesson missing its objective, input, practice, production, assessment, or required assets is incomplete.

## 7. Teaching method: Four Strands + task-based learning

Across a course, deliberately balance:

1. **Meaning-focused input:** learners understand level-appropriate listening and reading.
2. **Meaning-focused output:** learners communicate through speaking and writing to express real meaning.
3. **Language-focused learning:** explicit, brief attention to useful vocabulary, grammar, sounds, spelling, and discourse features.
4. **Fluency development:** learners use familiar language with increasing speed, confidence, and automaticity.

Each unit should contain a task cycle:
- pre-task: activate context and supply only the support needed;
- task: learners complete a meaningful outcome;
- planning/reporting or performance: learners communicate their result;
- language focus: notice and improve useful language;
- repeat/transfer: try again or apply the language in a new context.

Do not make every activity a grammar quiz. Do not remove explicit explanation; place it where it helps learners complete and improve the task.

## 8. Assessment and mastery

Use backward design:
1. define the Can-Do outcome;
2. define what successful performance looks or sounds like;
3. build the assessment;
4. create practice that prepares learners for it.

### Assessment types

- Listening: identify main idea, details, speaker intent, or response in audio.
- Reading: understand gist, details, purpose, and simple inference as level allows.
- Speaking: recorded or live production assessed with level-appropriate rubrics; where automated speech scoring is unavailable, provide self-check and human/peer review rather than inventing a score.
- Writing: produce a message or text assessed against task-specific criteria.
- Language resources: vocabulary, grammar, spelling, and pronunciation checks in context.
- Interaction: respond appropriately, ask follow-up questions, clarify, and repair misunderstandings.

### Production rubric

Use level-specific descriptors for:
- task achievement and relevance;
- comprehensibility / intelligibility;
- language control and accuracy;
- vocabulary and expression range;
- fluency, organisation, and interaction where relevant.

Do not apply one universal rubric unchanged from Pre-A1 to C2.

### Mastery policy

The existing 70% guided-practice and 80% independent-test thresholds may remain provisional implementation defaults, not universal research-backed cut-offs. They must be validated through pilot data and reviewed by level and task type.

A learner should not pass a lesson solely by repeatedly guessing multiple-choice answers. For lessons with productive outcomes, require a production attempt or an equivalent observable task. Critical skill gaps should trigger targeted practice, not an arbitrary block without explanation.

Separate:
- activity completion;
- lesson objective mastery;
- unit progress;
- level proficiency estimate.

Never label an app-internal XP total as CEFR proficiency.

## 9. Vocabulary, review, and retention

- Introduce words in meaningful contexts, not as isolated translation pairs only.
- Provide multiple encounters across different examples and tasks.
- Use active retrieval: recall meaning or form before revealing the answer.
- Space reviews over time and adapt intervals based on performance.
- Ask learners to use vocabulary in a new sentence or task.
- Record error types and distinguish a forgotten item from a misunderstanding.
- Avoid flooding a learner with a large review queue; prioritise useful and weak items.

The existing review engine and interval schedule should be audited and retained if correct. Review scheduling must be tested for timezone, due-date, duplicate, and failure cases.

## 10. Media and audio quality contract

### Images

- Use a real, semantically relevant photograph or a purpose-made instructional illustration.
- Do not use 🔎, generic emoji, or unrelated stock imagery as a substitute for a target concept.
- A single generic image must not be reused for unrelated vocabulary merely because the words share a broad topic.
- Include useful alt text and crop responsively.
- Provide a deliberate no-image state only when the lesson genuinely does not require a visual.
- Verify image URL availability and licensing/usage suitability before release.

### Audio

Every required audio asset must have:
- stable asset ID and repository path/URL;
- exact transcript matching the recording;
- language, accent/model, and intended speed metadata;
- verified status and a successful playback check;
- play, pause/stop, replay, and clear loading/error states where supported.

Bundled audio is the preferred source. Browser speech synthesis may be a fallback for supported environments, but it must be labelled as generated speech and must not be counted as a verified recording. Never silently claim a lesson has audio when its file is missing.

### Asset manifest

Maintain a machine-readable manifest with fields such as:
id, path, type, transcript, language, accent, duration, license/source, verified, and used_by.

Add automated checks for missing files, invalid references, and transcript/metadata omissions. Manual listening and image relevance review remain required.

## 11. Product architecture

The learner-facing product should have a small, consistent navigation structure:

- **Learn:** current lesson, next step, unit path, level map.
- **Practice:** listening, pronunciation, speaking, reading, writing, and focused drills.
- **Review:** due vocabulary and language items, with retrieval practice.
- **Progress:** Can-Do evidence, skill-level view, completed objectives, streak/XP as motivation only.
- **Profile:** level, learning goal, language, accessibility, theme, and account settings.

Supporting capabilities:
- placement/diagnostic assessment;
- personalised learning plan based on skill evidence;
- content and assessment bank management;
- secure owner/admin dashboard;
- course and unit tests;
- learner feedback and issue reporting;
- offline/resilient media behaviour where feasible.

The home screen should answer: **Where am I? What should I do now? Why does it matter? What can I do after this?**

Do not add navigation items or dashboards without a clear learner or operational purpose. Keep the owner dashboard private and separate from learner-facing progress.

## 12. Technical and operational constraints

- Mobile-first and Telegram WebView compatible.
- Keep the core learning experience functional without paid AI services.
- Prefer bundled, cached, or open-source media pipelines where licensing and quality allow.
- Do not introduce a mandatory paid server/API dependency without an explicit product decision.
- Keep sensitive answer keys and assessment internals server-side.
- Validate and sanitise user input; protect owner-only endpoints and data.
- Preserve existing working data models and migrations unless an audit proves a change is necessary.
- Add tests for learning logic, content contracts, access control, asset integrity, and critical UI flows.
- Avoid large dependency additions and heavy media payloads; measure mobile performance.

## 13. Delivery roadmap

Work in this order. Do not skip ahead because a later level looks more impressive.

### Phase 0 — Governance and baseline
- Adopt this document as the governing plan.
- Record existing product decisions and known exceptions.
- Inspect open PRs and current main branch before new source changes.
- Do not mix unrelated fixes into the curriculum baseline.

### Phase 1 — Full repository and learning-system audit
- Inventory routes, screens, components, endpoints, content files, schemas, tests, audio, images, and deployment configuration.
- Map existing lesson stages and learning-engine behaviour to this plan.
- Audit Pre-A1, A1, A2, B1, B2, C1, and C2 coverage without assuming that folder presence means completion.
- Identify broken media references, missing assets, inaccurate examples, answer leakage, inaccessible controls, and dead-end flows.
- Produce a gap report ranked by learner impact, severity, and effort.
- Preserve sound existing code; do not rewrite for cosmetic consistency.

### Phase 2 — Canonical lesson and media contracts
- Define and validate one content schema.
- Define assessment and feedback schemas.
- Define audio/image manifests and automated integrity checks.
- Build one end-to-end reference lesson that meets all contracts.

### Phase 3 — Complete the beginner foundation
- Finish and quality-review Pre-A1.
- Build a coherent A1 course with balanced skills and practical tasks.
- Verify all required images and recordings.
- Pilot with beginner learners and revise based on evidence.

### Phase 4 — A2
- Design a complete A2 syllabus from Can-Do outcomes.
- Build, assess, review, and pilot the course before declaring completion.

### Phase 5 — B1 and B2
- Expand beyond the current starter units.
- Add authentic/appropriately adapted listening and reading, extended speaking/writing tasks, and level-specific rubrics.
- Validate language complexity and progression with qualified reviewers.

### Phase 6 — C1 and C2
- Design advanced academic, professional, social, and stylistic communication outcomes.
- Include synthesis, nuance, register, argument, and demanding source material.
- Do not promise these levels until expert review and pilot evidence exist.

### Phase 7 — Product completeness and reliability
- Complete placement, review, skill progress, accessibility, private administration, analytics, and support flows.
- Test security, performance, resilience, and data integrity.

### Phase 8 — Pilot and release
- Run structured pilots with learners at different levels.
- Measure task success, retention, drop-off, media reliability, and learner feedback.
- Fix critical issues, document known limitations, and publish only claims supported by evidence.

## 14. Change-control rules

Every proposed change must include:
- learner problem or evidence motivating it;
- affected Can-Do outcomes and skills;
- affected screens, content, data, and tests;
- compatibility and migration risks;
- measurable acceptance criteria;
- rollback or recovery plan when data or deployment is affected.

Required engineering workflow:
1. inspect current implementation and branch/PR state;
2. reproduce or establish baseline;
3. identify root cause;
4. make the smallest coherent change;
5. add/update tests;
6. run checks, tests, and build;
7. inspect diff and regression risk;
8. merge only with verified green checks and explicit merge approval;
9. deploy separately and verify the deployed result.

Do not:
- modify the main branch directly for multi-file product work;
- merge a PR with missing, pending, or failing required checks;
- claim a test, merge, or deployment succeeded without evidence;
- introduce a new curriculum direction without updating this document and recording why;
- add a visual/audio placeholder that looks complete but is not instructionally valid.

## 15. Definition of done

A feature is done only when:
- it solves the stated learner or operational problem;
- the experience is understandable on a phone;
- all required states (loading, empty, error, success) are handled;
- content and media are accurate and verified;
- accessibility and Persian/English directionality are checked;
- automated checks and relevant tests pass;
- no answer key or private data is exposed;
- documentation and telemetry are updated where needed;
- the change is reviewed and its release state is accurately reported.

A course or CEFR level has a higher bar: complete syllabus, validated content, all required media, assessments for the relevant skills, expert review, and learner-pilot evidence.

## 16. Immediate next action

The next implementation task after this plan is accepted is **Phase 1: a full repository audit**. The audit must produce a factual baseline and gap report before curriculum or UI source code is changed. The existing open media/audio PR must be assessed separately and must not be treated as a substitute for the audit or as evidence that B1/B2 are complete.
