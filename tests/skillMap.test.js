import test from 'node:test';
import assert from 'node:assert/strict';
import { getLessonSkillFocus, getMappedLessonIds, SKILL_LABELS } from '../src/lib/skillMap.js';
import { LESSONS } from '../tgcloud/lib/content.js';

test('every published lesson has at least two meaningful skill-focus labels', () => {
  for (const lesson of LESSONS) {
    const focus = getLessonSkillFocus(lesson.id);
    assert.ok(focus.length >= 2, lesson.id + ' needs skill focus');
    assert.ok(focus.every((item) => item.fa && item.en), lesson.id + ' needs bilingual labels');
  }
});

test('skill map covers the published catalogue without unknown keys', () => {
  assert.deepEqual(new Set(getMappedLessonIds()), new Set(LESSONS.map((lesson) => lesson.id)));
  for (const lessonId of getMappedLessonIds()) {
    for (const item of getLessonSkillFocus(lessonId)) assert.ok(SKILL_LABELS[item.key], item.key);
  }
});
