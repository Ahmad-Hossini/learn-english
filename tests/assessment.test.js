import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateCreate, evaluateAssessment, getAssessmentIds, getLessonStageData } from '../tgcloud/lib/assessment.js';
import { calculateMasteryResult } from '../tgcloud/lib/lessonFlow.js';

test('public stage data never includes answer keys', () => {
  const data = getLessonStageData('a1-sentence-basics');
  assert.ok(data.createTask.prompt);
  assert.ok(data.assessmentExercises.length >= 3);
  assert.equal(JSON.stringify(data).includes('acceptedAnswers'), false);
});

test('create answers are checked against server-only authored answers', () => {
  assert.equal(evaluateCreate('a1-sentence-basics', 'I drink milk.').correct, true);
  assert.equal(evaluateCreate('a1-sentence-basics', 'milk drink I').correct, false);
  assert.equal(evaluateCreate('unknown', 'I drink milk.').available, false);
});

test('assessment IDs are lesson-scoped and answers are validated', () => {
  const ids = getAssessmentIds('a1-present-simple');
  assert.equal(ids.length, 3);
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
