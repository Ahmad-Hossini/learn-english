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
  const fillPrompt = String(exercise.prompt || '').replace(/\\s*\\([^)]*\\)\\s*$/, '');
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
