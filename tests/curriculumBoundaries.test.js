import test from 'node:test';
import assert from 'node:assert/strict';
import { LESSONS } from '../tgcloud/lib/content.js';
import { evaluateCreate, evaluateAssessment } from '../tgcloud/lib/assessment.js';

const lesson = (id) => LESSONS.find((item) => item.id === id);

test('sentence basics teaches word order before third-person verb changes', () => {
  const item = lesson('a1-sentence-basics');
  assert.ok(item);
  assert.ok(item.examples.some((example) => example.en === 'We read books.'));
  assert.ok(!item.examples.some((example) => /^(he|she|it) /i.test(example.en)));
  assert.equal(evaluateAssessment('a1-sentence-basics', 'sb-t2', 'read')?.correct, true);
  assert.equal(evaluateAssessment('a1-sentence-basics', 'sb-t2', 'reads')?.correct, false);
  assert.equal(evaluateCreate('a1-sentence-basics', 'We play football.')?.correct, true);
  assert.equal(evaluateCreate('a1-sentence-basics', 'She plays football.')?.correct, false);
});

test('present simple owns third-person singular verb forms', () => {
  assert.equal(evaluateCreate('a1-present-simple', 'I work every day.')?.correct, true);
  assert.equal(evaluateCreate('a1-present-simple', 'She works every day.')?.correct, true);
  assert.equal(evaluateCreate('a1-present-simple', 'I works every day.')?.correct, false);
  assert.equal(evaluateCreate('a1-present-simple', 'She work every day.')?.correct, false);
});

test('objects lesson focuses on articles, plurals and demonstratives, not ownership', () => {
  const item = lesson('a1-objects-and-things');
  assert.ok(item.examples.some((example) => example.en === 'These are keys.'));
  assert.equal(evaluateCreate('a1-objects-and-things', 'This is a lamp.')?.correct, true);
  assert.equal(evaluateCreate('a1-objects-and-things', 'This is my phone.')?.correct, false);
});

test('family lesson evaluates possessive language in a new context', () => {
  assert.equal(evaluateCreate('a1-family-and-possessives', 'Her sister is kind.')?.correct, true);
  assert.equal(evaluateCreate('a1-family-and-possessives', 'Sara\'s phone.')?.correct, true);
});
