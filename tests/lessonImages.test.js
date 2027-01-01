import test from 'node:test';
import assert from 'node:assert/strict';
import { getLessonImageSources, normalizeLessonWord, LESSON_IMAGE_WORDS } from '../src/lib/lessonImages.js';

const PUBLISHED_VOCABULARY = ["drink","read","water","work","study","every day","coffee","live","like","apple","book","cat","dog","egg","map","sit","pen","sun","hot","hello","hi","good morning","good evening","thanks","goodbye","name","age","country","city","student","i","you","he","she","we","they","it","bag","key","box","chair","mother","father","brother","sister","phone","room","table","bed","kitchen","men","ship","thin","stop","flag","yesterday","visited","went","had","last night","plan","tonight","help","please","travel","currently","outside","stay","prepare","temporary","wider","comfortable","faster","crowded","expensive","quantity","enough","a few","a little","fridge","obligation","advice","possible","must","perhaps","condition","result","miss","arrive","join","experience","ever","twice","recently","achievement","prefer","flexible","although","however","evidence","cancelled","schedule","contact","instead","solution","intention","arrangement","prediction","goal","improve","argue","admittedly","nevertheless","justified","unlikely","alternative","outcome","regret","suppose","conduct","survey","publish","suggest","revise","highlight","whereas","taken together","factor","overall"];

test('every vocabulary item in the published curriculum has a local illustration', () => {
  const missing = PUBLISHED_VOCABULARY.filter((word) => !getLessonImageSources(word)[0]);
  assert.deepEqual(missing, []);
});

test('all mapped images use bundled same-origin lesson assets', () => {
  for (const word of PUBLISHED_VOCABULARY) {
    const [src, fallback] = getLessonImageSources(word);
    assert.ok(src.startsWith('/images/lessons/'), word);
    assert.ok(src.endsWith('.svg'), word);
    assert.equal(fallback, '');
  }
});

test('word normalization handles punctuation, spacing and case', () => {
  assert.equal(normalizeLessonWord('  GOOD   MORNING! '), 'good morning');
  assert.ok(getLessonImageSources('GOOD MORNING!')[0]);
});

test('unknown words do not fall back to unreliable third-party image hosts', () => {
  assert.deepEqual(getLessonImageSources('unmapped vocabulary'), ['', '']);
  assert.deepEqual(getLessonImageSources(''), ['', '']);
});

test('all category assets are represented in the vocabulary map', () => {
  assert.ok(LESSON_IMAGE_WORDS.length >= PUBLISHED_VOCABULARY.length);
});
