// Shared contract for the seven-part lesson experience.
export const LESSON_STAGES = Object.freeze([
  { id: 'learn', order: 1, title: 'Learn', titleFa: 'آموزش' },
  { id: 'examples', order: 2, title: 'Examples', titleFa: 'مثال‌ها' },
  { id: 'listen', order: 3, title: 'Listen', titleFa: 'شنیداری' },
  { id: 'practice', order: 4, title: 'Practice', titleFa: 'تمرین هدایت‌شده' },
  { id: 'create', order: 5, title: 'Create', titleFa: 'تولید مستقل' },
  { id: 'test', order: 6, title: 'Test', titleFa: 'آزمون تسلط' },
  { id: 'review', order: 7, title: 'Review', titleFa: 'مرور' },
]);

export function getLessonStageAvailability(lesson = {}) {
  const examples = Array.isArray(lesson.examples) ? lesson.examples : [];
  const vocabulary = Array.isArray(lesson.vocabulary) ? lesson.vocabulary : [];
  const exercises = Array.isArray(lesson.exercises) ? lesson.exercises : [];
  const assessment = Array.isArray(lesson.assessmentExercises) ? lesson.assessmentExercises : [];
  return {
    learn: Boolean(lesson.explanation || lesson.explanationFa || lesson.pattern || lesson.patternFa),
    examples: examples.length > 0,
    listen: examples.some((item) => typeof item.en === 'string' && item.en.trim()),
    practice: exercises.length > 0,
    create: Boolean(lesson.createTask && typeof lesson.createTask.prompt === 'string' && lesson.createTask.prompt.trim()),
    test: assessment.length > 0,
    review: vocabulary.length > 0 || exercises.length > 0,
  };
}

export function getMissingLessonStages(lesson) {
  const availability = getLessonStageAvailability(lesson);
  return LESSON_STAGES.filter((stage) => !availability[stage.id]).map((stage) => stage.id);
}


/**
 * Enforce server-side stage order using persisted, correct attempts only.
 * Practice and assessment retries are allowed; later stages cannot be submitted
 * until their prerequisites have been passed.
 */
export function getStageSubmissionGate({ lesson, stage, questionId, attempts = [], assessmentIds = [] }) {
  const passed = new Set(attempts.filter((item) => item.correct).map((item) => item.exerciseId));
  const attempted = new Set(attempts.map((item) => item.exerciseId));
  const missingPractice = (lesson?.exercises || [])
    .filter((item) => !passed.has(item.id)).map((item) => item.id);
  if (missingPractice.length) {
    return { allowed: false, code: 'PRACTICE_INCOMPLETE', missingPracticeCount: missingPractice.length };
  }
  if (stage === 'create') return { allowed: true };
  if (stage !== 'test') return { allowed: false, code: 'INVALID_STAGE' };
  if (!passed.has(`stage:create:${lesson.id}`)) {
    return { allowed: false, code: 'CREATE_REQUIRED' };
  }
  const currentIndex = assessmentIds.indexOf(questionId);
  if (currentIndex < 0) return { allowed: false, code: 'ASSESSMENT_NOT_FOUND' };
  const missingPrevious = assessmentIds.slice(0, currentIndex)
    .filter((id) => !attempted.has(`stage:test:${lesson.id}:${id}`));
  if (missingPrevious.length) {
    return { allowed: false, code: 'ASSESSMENT_SEQUENCE', missingQuestionIds: missingPrevious };
  }
  return { allowed: true };
}

export function calculateMasteryResult(correctAssessmentIds = [], assessmentIds = [], createPassed = false, threshold = 80, attemptedAssessmentIds = correctAssessmentIds) {
  const required = [...new Set(assessmentIds)];
  const correct = new Set(correctAssessmentIds);
  const attempted = new Set(attemptedAssessmentIds);
  const passedCount = required.filter((id) => correct.has(id)).length;
  const attemptedCount = required.filter((id) => attempted.has(id)).length;
  const score = required.length ? Math.round((passedCount / required.length) * 100) : 0;
  const validThreshold = Number.isFinite(threshold) ? Math.min(100, Math.max(1, threshold)) : 80;
  return {
    passedCount,
    total: required.length,
    score,
    createPassed: Boolean(createPassed),
    passed: required.length > 0 && attemptedCount === required.length && score >= validThreshold && Boolean(createPassed),
  };
}

// Keep feedback useful in both supported lesson languages without exposing answer keys.
export function buildStageFeedback(stage, correct) {
  if (correct) {
    return stage === 'create'
      ? {
          en: 'Well done. You created an answer that matches the lesson goal. Continue and check whether you can apply the same idea in a new question.',
          fa: 'آفرین! پاسخ مستقلی ساختی که با هدف درس مطابقت دارد. حالا در آزمون بررسی می‌کنیم که آیا می‌توانی همین مفهوم را در پرسشی تازه هم به‌کار ببری.',
        }
      : {
          en: 'Correct. Notice why this answer works, then use the same idea on the next question.',
          fa: 'درست است. دقت کن چرا این پاسخ درست است؛ سپس همین نکته را در پرسش بعدی به‌کار ببر.',
        };
  }
  return stage === 'create'
    ? {
        en: 'Not quite yet. Compare your answer with the lesson pattern and example. Check the word order and try to build a new answer—not just copy the example.',
        fa: 'هنوز کاملاً درست نیست. پاسخ خود را با الگو و مثال درس مقایسه کن. ترتیب واژه‌ها را بررسی کن و یک پاسخ تازه بساز؛ فقط مثال را کپی نکن.',
      }
    : {
        en: 'Not quite. Read the question again, compare each option with the lesson example, and look for the word or sound that changes the meaning.',
        fa: 'هنوز درست نیست. پرسش را دوباره بخوان، گزینه‌ها را با مثال درس مقایسه کن و به واژه یا صدایی توجه کن که معنی را تغییر می‌دهد.',
      };
}
