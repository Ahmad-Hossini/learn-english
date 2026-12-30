import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateCreate, evaluateAssessment, getAssessmentIds, getLessonStageData } from '../tgcloud/lib/assessment.js';
import { calculateMasteryResult } from '../tgcloud/lib/lessonFlow.js';

test('public stage data never includes answer keys', () => {
  const data = getLessonStageData('a1-sentence-basics');
  assert.ok(data.createTask.prompt);
  assert.ok(data.assessmentExercises.length >= 7);
  assert.equal(JSON.stringify(data).includes('acceptedAnswers'), false);
});

test('create answers are checked against server-only authored answers', () => {
  assert.equal(evaluateCreate('a1-sentence-basics', 'I drink milk.').correct, true);
  assert.equal(evaluateCreate('a1-sentence-basics', 'milk drink I').correct, false);
  assert.equal(evaluateCreate('unknown', 'I drink milk.').available, false);
});

test('assessment IDs are lesson-scoped and answers are validated', () => {
  const ids = getAssessmentIds('a1-present-simple');
  assert.equal(ids.length, 7);
  assert.equal(evaluateAssessment('a1-present-simple', ids[0], 'studies').correct, true);
  assert.equal(evaluateAssessment('a1-present-simple', ids[0], 'study').correct, false);
  assert.equal(evaluateAssessment('a1-present-simple', 'not-real', 'studies'), null);
});

test('mastery requires 80 percent and a passed create task', () => {
  const ids = getAssessmentIds('a1-sentence-basics');
  assert.equal(calculateMasteryResult(ids.slice(0, 2), ids, true, 80).passed, false);
  assert.equal(calculateMasteryResult(ids, ids, false, 80).passed, false);
  assert.equal(calculateMasteryResult(ids, ids, true, 80).passed, true);
});

test('Pre-A1 phonics lesson teaches letter sounds and CVC blending with server-checked mastery', () => {
  const data = getLessonStageData('pre-a1-letter-sounds');
  assert.ok(data.createTask.prompt.includes('/m/'));
  assert.equal(data.assessmentExercises.length, 9);
  // The current task asks learners to blend map and add one more CVC word.
  assert.equal(evaluateCreate('pre-a1-letter-sounds', 'map; cat').correct, true);
  assert.equal(evaluateCreate('pre-a1-letter-sounds', 'map; pen').correct, true);
  // Letter names separated by hyphens are not a blended word.
  assert.equal(evaluateCreate('pre-a1-letter-sounds', 'm-a-p; cat').correct, false);
  assert.equal(evaluateAssessment('pre-a1-letter-sounds', 'ph-t4', 'pen').correct, true);
  assert.equal(evaluateAssessment('pre-a1-letter-sounds', 'ph-t4', 'pan').correct, false);
});
