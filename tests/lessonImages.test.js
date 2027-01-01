import test from 'node:test';
import assert from 'node:assert/strict';
import { access } from 'node:fs/promises';
import { getLessonImageSources, normalizeLessonWord, LESSON_IMAGE_WORDS, LESSON_IMAGE_ASSETS, NO_IMAGE_WORDS } from '../src/lib/lessonImages.js';

const PUBLISHED_VOCABULARY = ["drink","read","water","work","study","every day","coffee","live","like","apple","book","cat","dog","egg","map","sit","pen","sun","hot","hello","hi","good morning","good evening","thanks","goodbye","name","age","country","city","student","i","you","he","she","we","they","it","bag","key","box","chair","mother","father","brother","sister","phone","room","table","bed","kitchen","men","ship","thin","stop","flag","yesterday","visited","went","had","last night","plan","tonight","help","please","travel","currently","outside","stay","prepare","temporary","wider","comfortable","faster","crowded","expensive","quantity","enough","a few","a little","fridge","obligation","advice","possible","must","perhaps","condition","result","miss","arrive","join","experience","ever","twice","recently","achievement","prefer","flexible","although","however","evidence","cancelled","schedule","contact","instead","solution","intention","arrangement","prediction","goal","improve","argue","admittedly","nevertheless","justified","unlikely","alternative","outcome","regret","suppose","conduct","survey","publish","suggest","revise","highlight","whereas","taken together","factor","overall"];

test('every published vocabulary item is explicitly classified as visual or intentionally text-only', () => {
  const classified = new Set([...LESSON_IMAGE_WORDS, ...NO_IMAGE_WORDS]);
  const unclassified = PUBLISHED_VOCABULARY.filter(word => !classified.has(word));
  assert.deepEqual(unclassified, []);
  assert.equal(new Set([...LESSON_IMAGE_WORDS, ...NO_IMAGE_WORDS]).size, LESSON_IMAGE_WORDS.length + NO_IMAGE_WORDS.length);
});

test('each mapped vocabulary item points to a bundled local illustration file', async () => {
  for (const word of LESSON_IMAGE_WORDS) {
    const [src, fallback] = getLessonImageSources(word);
    assert.ok(src.startsWith('/images/lessons/'), word);
    assert.equal(fallback, '');
    await access(new URL(`../public${src}`, import.meta.url));
  }
});

test('concrete vocabulary uses a semantically specific illustration', () => {
  const expected = {
    apple: '/images/lessons/apple.svg',
    egg: '/images/lessons/egg.svg',
    water: '/images/lessons/water.svg',
    coffee: '/images/lessons/coffee.svg',
    cat: '/images/lessons/cat.svg',
    dog: '/images/lessons/dog.svg',
    book: '/images/lessons/book.svg',
    pen: '/images/lessons/pen.svg',
    map: '/images/lessons/map.svg',
    ship: '/images/lessons/ship.svg',
    flag: '/images/lessons/flag.svg',
    sun: '/images/lessons/sun.svg',
    hot: '/images/lessons/thermometer.svg',
    fridge: '/images/lessons/fridge.svg',
    city: '/images/lessons/city.svg',
    student: '/images/lessons/student.svg',
  };
  for (const [word, src] of Object.entries(expected)) assert.equal(getLessonImageSources(word)[0], src, word);
});

test('abstract, grammatical and action words do not receive misleading category images', () => {
  for (const word of ['faster','wider','crowded','expensive','although','however','evidence','quantity','every day','sit','travel','men']) {
    assert.deepEqual(getLessonImageSources(word), ['', ''], word);
  }
});

test('word normalization handles punctuation, spacing and case', () => {
  assert.equal(normalizeLessonWord('  GOOD   MORNING! '), 'good morning');
  assert.equal(getLessonImageSources('GOOD MORNING!')[0], '');
  assert.ok(getLessonImageSources('APPLE!')[0]);
});

test('unknown words never fall back to third-party image hosts', () => {
  assert.deepEqual(getLessonImageSources('unmapped vocabulary'), ['', '']);
  assert.deepEqual(getLessonImageSources(''), ['', '']);
});
