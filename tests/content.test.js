import test from 'node:test';
import assert from 'node:assert/strict';
import { LEVELS, LESSONS, getPublicLessons, isLessonUnlocked } from '../tgcloud/lib/content.js';

const foundation = LESSONS.filter((lesson) => lesson.level === 'PRE-A1');

test('publishes the seven ordered Pre-A1 foundation lessons and beginner and intermediate levels', () => {
  assert.deepEqual(foundation.map((lesson) => lesson.id), [
    'pre-a1-alphabet-sounds',
    'pre-a1-letter-sounds',
    'pre-a1-greetings',
    'pre-a1-introductions',
    'pre-a1-pronouns-to-be',
    'pre-a1-short-vowels',
    'pre-a1-digraphs-blends',
  ]);
  assert.equal(LESSONS.filter((lesson) => lesson.level === 'A1').length, 8);
  assert.equal(LESSONS.filter((lesson) => lesson.level === 'B1').length, 4);
  assert.equal(LESSONS.filter((lesson) => lesson.level === 'B2').length, 4);
  assert.ok(LEVELS.includes('PRE-A1'));
});

test('every foundation lesson has bilingual examples, vocabulary, and guided exercises', () => {
  for (const lesson of foundation) {
    assert.ok(lesson.examples.length >= 4, lesson.id);
    assert.ok(lesson.vocabulary.length >= 4, lesson.id);
    assert.ok(lesson.exercises.length >= 3, lesson.id);
    for (const example of lesson.examples) {
      assert.ok(example.en && example.fa && example.pronunciationFa, lesson.id);
    }
    for (const item of lesson.vocabulary) {
      assert.ok(item.word && item.meaning && item.example && item.examplePronunciationFa, lesson.id);
    }
  }
});

test('public lesson payload never exposes answer keys', () => {
  const published = getPublicLessons().filter((lesson) => lesson.level === 'PRE-A1');
  assert.equal(published.length, 7);
  for (const lesson of published) {
    for (const exercise of lesson.exercises) {
      assert.equal(Object.hasOwn(exercise, 'acceptedAnswers'), false);
    }
  }
});

test('Pre-A1 lessons unlock in order and the first lesson of a selected course is the placement entry', () => {
  assert.equal(isLessonUnlocked(foundation[0], new Set()), true);
  assert.equal(isLessonUnlocked(foundation[1], new Set()), false);
  assert.equal(isLessonUnlocked(foundation[1], new Set([foundation[0].id])), true);
  assert.equal(isLessonUnlocked(foundation[2], new Set([foundation[0].id])), false);
  assert.equal(isLessonUnlocked(LESSONS.find((lesson) => lesson.id === 'a1-sentence-basics'), new Set()), true);
  assert.equal(isLessonUnlocked({ id: 'not-in-catalogue', level: 'A1', order: 1 }, new Set()), false);
});


test('publishes all eight A1 lessons in sequence with complete bilingual teaching content', () => {
  const a1 = LESSONS.filter((lesson) => lesson.level === 'A1').sort((a, b) => a.order - b.order);
  assert.deepEqual(a1.map((lesson) => lesson.id), [
    'a1-sentence-basics',
    'a1-present-simple',
    'a1-negatives-questions',
    'a1-objects-and-things',
    'a1-family-and-possessives',
    'a1-home-and-places',
    'a1-past-events',
    'a1-plans-requests',
  ]);
  for (const lesson of a1.slice(3)) {
    assert.ok(lesson.titleFa && lesson.descriptionFa && lesson.patternFa && lesson.explanationFa, lesson.id);
    assert.ok(lesson.examples.length >= 5, lesson.id);
    assert.ok(lesson.vocabulary.length >= 5, lesson.id);
    assert.ok(lesson.exercises.length >= 5, lesson.id);
    for (const example of lesson.examples) {
      assert.ok(example.en && example.fa && example.pronunciationFa, lesson.id);
    }
    for (const word of lesson.vocabulary) {
      assert.ok(word.word && word.meaning && word.example && word.examplePronunciationFa, lesson.id);
    }
  }
});

test('new A1 exercises have unique IDs and every authored accepted answer is accepted by the learning engine', async () => {
  const { evaluateAnswer } = await import('../tgcloud/lib/learningEngine.js');
  const added = LESSONS.filter((lesson) => lesson.level === 'A1' && lesson.order >= 4);
  const ids = added.flatMap((lesson) => lesson.exercises.map((exercise) => exercise.id));
  assert.equal(new Set(ids).size, ids.length);
  for (const lesson of added) {
    for (const exercise of lesson.exercises) {
      for (const answer of exercise.acceptedAnswers) {
        assert.equal(evaluateAnswer(exercise, answer).correct, true, `${lesson.id} / ${exercise.id} / ${answer}`);
      }
    }
  }
});

test('new A1 lesson answer keys remain server-side and lessons unlock in order', () => {
  const added = LESSONS.filter((lesson) => lesson.level === 'A1').sort((a, b) => a.order - b.order);
  const publicLessons = getPublicLessons().filter((lesson) => lesson.level === 'A1');
  for (const lesson of publicLessons.slice(3)) {
    for (const exercise of lesson.exercises) {
      assert.equal(Object.hasOwn(exercise, 'acceptedAnswers'), false);
    }
  }
  assert.equal(isLessonUnlocked(added[3], new Set()), false);
  assert.equal(isLessonUnlocked(added[3], new Set([added[2].id])), true);
  assert.equal(isLessonUnlocked(added[4], new Set([added[2].id])), false);
  assert.equal(isLessonUnlocked(added[4], new Set([added[2].id, added[3].id])), true);
  assert.equal(isLessonUnlocked(added[5], new Set([added[2].id, added[3].id])), false);
  assert.equal(isLessonUnlocked(added[5], new Set([added[2].id, added[3].id, added[4].id])), true);
});

test('publishes explicit stage availability without exposing assessment answers', () => {
  const published = getPublicLessons();
  const lesson = published.find((item) => item.id === 'a1-sentence-basics');
  assert.deepEqual(lesson.stageAvailability, {
    learn: true, examples: true, listen: true, practice: true,
    create: true, test: true, review: true,
  });
  assert.equal(Object.hasOwn(lesson, 'assessmentExercises'), false);
});


test('publishes sequenced B1 and B2 intermediate tracks with complete lesson stages', () => {
  for (const level of ['B1', 'B2']) {
    const lessons = LESSONS.filter((lesson) => lesson.level === level).sort((a, b) => a.order - b.order);
    assert.equal(lessons.length, 4);
    assert.deepEqual(lessons.map((lesson) => lesson.order), [1, 2, 3, 4]);
    for (const lesson of lessons) {
      assert.ok(lesson.titleFa && lesson.descriptionFa && lesson.patternFa && lesson.explanationFa, lesson.id);
      assert.ok(lesson.examples.length >= 5, lesson.id);
      assert.ok(lesson.vocabulary.length >= 5, lesson.id);
      assert.ok(lesson.exercises.length >= 5, lesson.id);
      for (const example of lesson.examples) assert.ok(example.en && example.fa && example.pronunciationFa, lesson.id);
      for (const word of lesson.vocabulary) assert.ok(word.word && word.meaning && word.example && word.examplePronunciationFa, lesson.id);
    }
  }
});

test('new beginner and intermediate lessons expose all seven stages without answer keys', () => {
  const added = LESSONS.filter((lesson) => ['pre-a1-short-vowels','pre-a1-digraphs-blends','a1-past-events','a1-plans-requests'].includes(lesson.id) || ['B1','B2'].includes(lesson.level));
  const published = getPublicLessons();
  for (const lesson of added) {
    const item = published.find((candidate) => candidate.id === lesson.id);
    assert.deepEqual(item.stageAvailability, { learn:true, examples:true, listen:true, practice:true, create:true, test:true, review:true }, lesson.id);
    for (const exercise of item.exercises) assert.equal(Object.hasOwn(exercise, 'acceptedAnswers'), false, lesson.id);
  }
});

test('new curriculum exercise IDs are unique and every accepted answer is recognised', async () => {
  const { evaluateAnswer } = await import('../tgcloud/lib/learningEngine.js');
  const added = LESSONS.filter((lesson) => lesson.order >= 6 || ['B1','B2'].includes(lesson.level));
  const ids = added.flatMap((lesson) => lesson.exercises.map((exercise) => exercise.id));
  assert.equal(new Set(ids).size, ids.length);
  for (const lesson of added) for (const exercise of lesson.exercises) for (const answer of exercise.acceptedAnswers) {
    assert.equal(evaluateAnswer(exercise, answer).correct, true, `${lesson.id} / ${exercise.id} / ${answer}`);
  }
});
