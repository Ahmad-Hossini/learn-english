// Shared contract for the seven-part lesson experience.
// Optional lesson fields are introduced additively; legacy lessons remain valid.
export const LESSON_STAGES = Object.freeze([
  { id: 'learn', order: 1, title: 'Learn', titleFa: 'آموزش' },
  { id: 'examples', order: 2, title: 'Examples', titleFa: 'مثال‌ها' },
  { id: 'listen', order: 3, title: 'Listen', titleFa: 'شنیداری' },
  { id: 'practice', order: 4, title: 'Practice', titleFa: 'تمرین هدایت‌شده' },
  { id: 'create', order: 5, title: 'Create', titleFa: 'تولید مستقل' },
  { id: 'test', order: 6, title: 'Test', titleFa: 'آزمون تسلط' },
  { id: 'review', order: 7, title: 'Review', titleFa: 'مرور' },
]);

// This is availability, not completion: a stage is never marked passed merely
// because its content exists. In particular, legacy practice is not a test.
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

// Mastery requires BOTH a separately authored assessment and a successful
// independent-production task. Existing lesson completion is not redefined.
export function calculateMasteryResult(correctAssessmentIds = [], assessmentIds = [], createPassed = false, threshold = 80) {
  const required = [...new Set(assessmentIds)];
  const correct = new Set(correctAssessmentIds);
  const passedCount = required.filter((id) => correct.has(id)).length;
  const score = required.length ? Math.round((passedCount / required.length) * 100) : 0;
  const validThreshold = Number.isFinite(threshold) ? Math.min(100, Math.max(1, threshold)) : 80;
  return {
    passedCount,
    total: required.length,
    score,
    createPassed: Boolean(createPassed),
    passed: required.length > 0 && score >= validThreshold && Boolean(createPassed),
  };
}
