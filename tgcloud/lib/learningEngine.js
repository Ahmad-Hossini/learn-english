const normalize = (value) => String(value ?? '').normalize('NFKC').toLowerCase()
  .replace(/[’‘]/g, "'").replace(/[.!?,;:]/g, '').replace(/\s+/g, ' ').trim();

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
  const correct = expected.some((item) => normalize(item) === normalized);
  const primary = expected[0] || '';
  return { correct, errorType: correct ? null : classifyError(answer, primary, exercise),
    correctAnswer: correct ? null : primary,
    feedback: correct ? 'Correct! Great work.' : 'Not quite. Review the pattern and try again.' };
}
export function reviewInterval(repetitions) {
  const days = [1, 3, 7, 14, 30];
  return days[Math.min(Math.max(repetitions - 1, 0), days.length - 1)] * 86400;
}
