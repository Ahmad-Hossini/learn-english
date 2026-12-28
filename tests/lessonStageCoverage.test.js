import test from 'node:test';
import assert from 'node:assert/strict';
import { LESSONS, getPublicLessons } from '../tgcloud/lib/content.js';
import { getLessonStageData } from '../tgcloud/lib/assessment.js';

test('every published lesson has all seven stages and a server assessment', () => {
  const publicLessons = getPublicLessons();
  assert.equal(publicLessons.length, LESSONS.length);
  for (const lesson of publicLessons) {
    assert.deepEqual(
      Object.entries(lesson.stageAvailability).filter(([, available]) => available).map(([stage]) => stage),
      ['learn', 'examples', 'listen', 'practice', 'create', 'test', 'review'],
      lesson.id,
    );
    const stageData = getLessonStageData(lesson.id);
    assert.ok(stageData?.createTask?.prompt, lesson.id + ' create task');
    assert.ok(stageData?.assessmentExercises?.length >= 3, lesson.id + ' assessment');
  }
});

test('assessment catalogue IDs match the canonical lesson IDs', () => {
  for (const lesson of LESSONS) {
    assert.ok(getLessonStageData(lesson.id), 'Missing assessment for ' + lesson.id);
  }
});
