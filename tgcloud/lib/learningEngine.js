export const XP_PER_EXERCISE = 10;

const normalize = (value) => String(value ?? '').normalize('NFKC').toLowerCase()
  .replace(/[’‘]/g, "'").replace(/[.!?,;:]/g, '').replace(/\s+/g, ' ').trim();

export function getUtcDayKey(value = new Date()) {
  return new Date(value).toISOString().slice(0, 10);
}

export function getPreviousUtcDayKey(dayKey) {
  const date = new Date(`${dayKey}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime())) throw new TypeError('A valid YYYY-MM-DD day key is required.');
  date.setUTCDate(date.getUTCDate() - 1);
  return getUtcDayKey(date);
}

export function calculateXpBaseline(currentXpTotal, historicalPassedExercises) {
  return Number(currentXpTotal || 0) - Number(historicalPassedExercises || 0) * XP_PER_EXERCISE;
}

export function calculateXpTotal(baseXp, rewardTotal) {
  return Number(baseXp || 0) + Number(rewardTotal || 0);
}

export function classifyError(answer, expected, exercise) {
  const actual = normalize(answer);
  const target = normalize(expected);
  if (!actual) return 'empty_answer';
  if (exercise.type === 'word_order' && actual.split(' ').sort().join(' ') === target.split(' ').sort().join(' ')) return 'word_order';
  if (/^(he|she|it)\s+\w+\b/.test(actual) && /^(he|she|it)\s+\w+s\b/.test(target)) return 'third_person_s';
  if (/^(do|does)\s/.test(actual) && /^does\s/.test(target)) return 'do_does';
  if (actual.split(' ').length !== target.split(' ').length) return 'sentence_structure';
  return 'grammar_or_word_choice';
}
export function evaluateAnswer(exercise, answer) {
  const normalized = normalize(answer);
  const expected = exercise.acceptedAnswers || [];
  const fillPrompt = String(exercise.prompt || '').replace(/\s*\([^)]*\)\s*$/, '');
  const completedFillSentences = exercise.type === 'fill' && fillPrompt.includes('___')
    ? expected.map((item) => normalize(fillPrompt.replace(/___/g, item)))
    : [];
  const correct = expected.some((item) => normalize(item) === normalized)
    || completedFillSentences.includes(normalized);
  const primary = expected[0] || '';
  return { correct, errorType: correct ? null : classifyError(answer, primary, exercise),
    correctAnswer: correct ? null : primary,
    feedback: correct ? 'Correct! Great work.' : 'Not quite. Review the pattern and try again.' };
}
export function reviewInterval(repetitions) {
  const days = [1, 3, 7, 14, 30];
  return days[Math.min(Math.max(repetitions - 1, 0), days.length - 1)] * 86400;
}

/**
 * Derive lesson mastery from distinct correctly completed exercise IDs.
 * Duplicate attempts must never inflate the score.
 */

/**
 * Build a deterministic daily plan from existing server-side learning records.
 * No new persistence is required: completed lessons and scheduled mistakes are
 * the source of truth, and XP is deliberately excluded from mastery decisions.
 */

/** Due items always come first; within each group, repeated errors receive priority. */
export function sortMistakesForReview(rows = [], now = Math.floor(Date.now() / 1000)) {
  return [...rows].sort((a, b) => {
    const aDue = Number(a.dueAt) <= now ? 0 : 1;
    const bDue = Number(b.dueAt) <= now ? 0 : 1;
    return aDue - bDue
      || Number(b.repetitions || 0) - Number(a.repetitions || 0)
      || Number(a.dueAt || 0) - Number(b.dueAt || 0)
      || Number(a.id || 0) - Number(b.id || 0);
  });
}

export function buildLearningPlan(lessons, progressRows = [], mistakeRows = [], now = Math.floor(Date.now() / 1000)) {
  const completed = new Set(progressRows.filter((row) => row.completed).map((row) => row.lessonId));
  const ordered = [...lessons].sort((a, b) => a.order - b.order);
  const nextLesson = ordered.find((item, index) => !completed.has(item.id)
    && (index === 0 || completed.has(ordered[index - 1].id))) || null;
  const openMistakes = mistakeRows.filter((item) => !item.resolved);
  const dueMistakes = openMistakes.filter((item) => Number(item.dueAt) <= now);
  const frequency = new Map();
  for (const item of openMistakes) {
    if (!item.errorType) continue;
    frequency.set(item.errorType, (frequency.get(item.errorType) || 0) + 1);
  }
  const focusErrorType = [...frequency.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0]?.[0] || null;
  return {
    action: dueMistakes.length ? 'review' : nextLesson ? 'continue' : 'complete',
    dueReviewCount: dueMistakes.length,
    openMistakeCount: openMistakes.length,
    focusErrorType,
    nextLesson: nextLesson ? {
      id: nextLesson.id, title: nextLesson.title,
      order: nextLesson.order, duration: nextLesson.duration,
    } : null,
  };
}

export function calculateLessonProgress(correctExerciseIds, lessonExerciseIds) {
  const required = new Set(lessonExerciseIds);
  if (required.size === 0) return { passedCount: 0, score: 0, completed: false };
  let passedCount = 0;
  for (const id of required) {
    if (correctExerciseIds.includes(id)) passedCount += 1;
  }
  return {
    passedCount,
    score: Math.round((passedCount / required.size) * 100),
    completed: passedCount === required.size,
  };
}
