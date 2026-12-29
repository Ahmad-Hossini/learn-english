import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateAnswer, reviewInterval, classifyError, getUtcDayKey,
  getPreviousUtcDayKey, calculateXpBaseline, calculateXpTotal,
} from '../tgcloud/lib/learningEngine.js';

test('accepts normalized case and punctuation',()=>{assert.equal(evaluateAnswer({type:'translate',acceptedAnswers:['I drink water.']},'i DRINK water').correct,true);});
test('identifies word order errors',()=>{const r=evaluateAnswer({type:'word_order',acceptedAnswers:['I drink water.']},'water I drink');assert.equal(r.correct,false);assert.equal(r.errorType,'word_order');});
test('spaced review intervals increase and cap at 30 days',()=>{assert.equal(reviewInterval(1),86400);assert.equal(reviewInterval(2),259200);assert.equal(reviewInterval(99),2592000);});
test('classifies empty answers',()=>{assert.equal(classifyError('','I read books.',{type:'translate'}),'empty_answer');});
test('uses UTC calendar days consistently across timezone offsets',()=>{assert.equal(getUtcDayKey(new Date('2026-12-16T23:30:00-05:00')),'2026-12-17');});
test('calculates the previous UTC day across a year boundary',()=>{assert.equal(getPreviousUtcDayKey('2027-01-01'),'2026-12-31');});
test('preserves legacy XP when initializing the reward ledger',()=>{assert.equal(calculateXpBaseline(80,5),30);assert.equal(calculateXpBaseline(20,5),-30);});
test('reconciles total XP from the baseline and unique rewards',()=>{assert.equal(calculateXpTotal(30,20),50);});

test('lesson progress counts distinct passed exercises only', async () => {
  const { calculateLessonProgress } = await import('../tgcloud/lib/learningEngine.js');
  assert.deepEqual(
    calculateLessonProgress(['a', 'a', 'b'], ['a', 'b', 'c']),
    { passedCount: 2, score: 67, completed: false },
  );
});

test('lesson progress reaches completion when concurrent submissions cover all exercises', async () => {
  const { calculateLessonProgress } = await import('../tgcloud/lib/learningEngine.js');
  assert.deepEqual(
    calculateLessonProgress(['a', 'b', 'c', 'a'], ['a', 'b', 'c']),
    { passedCount: 3, score: 100, completed: true },
  );
});

test('empty lesson catalog cannot be marked complete', async () => {
  const { calculateLessonProgress } = await import('../tgcloud/lib/learningEngine.js');
  assert.deepEqual(
    calculateLessonProgress(['a'], []),
    { passedCount: 0, score: 0, completed: false },
  );
});


test('lesson unlocks require completion of the immediately preceding lesson', async () => {
  const { isLessonUnlocked, LESSONS } = await import('../tgcloud/lib/content.js');
  assert.equal(isLessonUnlocked(LESSONS[0], new Set()), true);
  assert.equal(isLessonUnlocked(LESSONS[1], new Set()), false);
  assert.equal(isLessonUnlocked(LESSONS[1], new Set([LESSONS[0].id])), true);
  assert.equal(isLessonUnlocked(LESSONS[2], new Set([LESSONS[0].id])), false);
});

test('fill exercises accept the complete correctly completed sentence', () => {
  const exercise = {
    type: 'fill',
    prompt: 'She ___ English every day. (study)',
    acceptedAnswers: ['studies'],
  };
  assert.equal(evaluateAnswer(exercise, 'She studies English every day.').correct, true);
  assert.equal(evaluateAnswer(exercise, 'she STUDIES english every day').correct, true);
});


test('daily plan prioritizes due review before the next lesson', async () => {
  const { buildLearningPlan } = await import('../tgcloud/lib/learningEngine.js');
  const plan = buildLearningPlan(
    [{ id: 'l1', order: 1, title: 'First', duration: 5 }, { id: 'l2', order: 2, title: 'Second', duration: 6 }],
    [{ lessonId: 'l1', completed: true }],
    [{ exerciseId: 'e1', dueAt: 99, resolved: false, errorType: 'word_order' }],
    100,
  );
  assert.equal(plan.action, 'review');
  assert.equal(plan.dueReviewCount, 1);
  assert.equal(plan.nextLesson.id, 'l2');
  assert.equal(plan.focusErrorType, 'word_order');
});

test('daily plan recommends the first incomplete lesson when no review is due', async () => {
  const { buildLearningPlan } = await import('../tgcloud/lib/learningEngine.js');
  const plan = buildLearningPlan(
    [{ id: 'l1', order: 1, title: 'First', duration: 5 }, { id: 'l2', order: 2, title: 'Second', duration: 6 }],
    [],
    [{ exerciseId: 'e1', dueAt: 200, resolved: false, errorType: 'grammar_or_word_choice' }],
    100,
  );
  assert.equal(plan.action, 'continue');
  assert.equal(plan.dueReviewCount, 0);
  assert.equal(plan.nextLesson.id, 'l1');
});

test('daily plan reports completion only when every published lesson is complete', async () => {
  const { buildLearningPlan } = await import('../tgcloud/lib/learningEngine.js');
  const plan = buildLearningPlan(
    [{ id: 'l1', order: 1, title: 'First', duration: 5 }],
    [{ lessonId: 'l1', completed: true }],
    [],
    100,
  );
  assert.equal(plan.action, 'complete');
  assert.equal(plan.nextLesson, null);
});

test('smart review puts due items first and harder items first within each group', async () => {
  const { sortMistakesForReview } = await import('../tgcloud/lib/learningEngine.js');
  const ordered = sortMistakesForReview([
    { id: 1, dueAt: 50, repetitions: 1 },
    { id: 2, dueAt: 200, repetitions: 5 },
    { id: 3, dueAt: 40, repetitions: 3 },
    { id: 4, dueAt: 60, repetitions: 2 },
  ], 100);
  assert.deepEqual(ordered.map((item) => item.id), [3, 1, 2, 4]);
});
