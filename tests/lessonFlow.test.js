import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LESSON_STAGES, getLessonStageAvailability, getMissingLessonStages, calculateMasteryResult, buildStageFeedback,
} from '../tgcloud/lib/lessonFlow.js';

test('defines the seven lesson stages in the agreed order', () => {
  assert.deepEqual(LESSON_STAGES.map((stage) => stage.id), [
    'learn', 'examples', 'listen', 'practice', 'create', 'test', 'review',
  ]);
});

test('legacy lessons remain readable and missing new stages are explicit', () => {
  const lesson = {
    explanation: 'Learn the pattern.',
    examples: [{ en: 'I drink water.' }],
    vocabulary: [{ word: 'water' }],
    exercises: [{ id: 'p1' }],
  };
  assert.deepEqual(getLessonStageAvailability(lesson), {
    learn: true, examples: true, listen: true, practice: true,
    create: false, test: false, review: true,
  });
  assert.deepEqual(getMissingLessonStages(lesson), ['create', 'test']);
});

test('does not mistake existing practice exercises for an independent test', () => {
  const availability = getLessonStageAvailability({
    exercises: [{ id: 'practice-1' }],
  });
  assert.equal(availability.practice, true);
  assert.equal(availability.test, false);
});

test('mastery requires a separately authored assessment and a passed create task', () => {
  assert.deepEqual(calculateMasteryResult(['t1', 't2'], ['t1', 't2'], false), {
    passedCount: 2, total: 2, score: 100, createPassed: false, passed: false,
  });
  assert.equal(calculateMasteryResult(['t1'], ['t1', 't2'], true).passed, false);
  assert.equal(calculateMasteryResult(['t1', 't2'], ['t1', 't2'], true).passed, true);
});

test('stage feedback is actionable and available in Persian and English', () => {
  const wrongCreate = buildStageFeedback('create', false);
  assert.match(wrongCreate.en, /word order/i);
  assert.match(wrongCreate.fa, /ترتیب واژه‌ها/);
  const correctTest = buildStageFeedback('test', true);
  assert.match(correctTest.en, /Correct/);
  assert.match(correctTest.fa, /درست است/);
});

test('mastery threshold is configurable and bounded', () => {
  assert.equal(calculateMasteryResult(['t1'], ['t1', 't2'], true, 50).passed, true);
  assert.equal(calculateMasteryResult(['t1'], ['t1', 't2'], true, 101).passed, false);
  assert.equal(calculateMasteryResult(['t1'], [], true).passed, false);
});
