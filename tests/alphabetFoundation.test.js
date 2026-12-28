import test from 'node:test';
import assert from 'node:assert/strict';
import { ALPHABET_LETTERS } from '../src/lib/alphabet.js';

test('visual alphabet foundation contains all 26 letters in correct order', () => {
  assert.equal(ALPHABET_LETTERS.length, 26);
  assert.equal(ALPHABET_LETTERS.map(item => item.letter).join(''), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
});

test('each letter has a name, example word, Persian meaning, visual cue and sound cue', () => {
  for (const item of ALPHABET_LETTERS) {
    assert.ok(item.name, item.letter);
    assert.ok(item.word, item.letter);
    assert.ok(item.meaning, item.letter);
    assert.ok(item.visual, item.letter);
    assert.ok(item.sound, item.letter);
  }
});

test('the five English vowel letters are explicitly identified', () => {
  assert.deepEqual(ALPHABET_LETTERS.filter(item => item.vowel).map(item => item.letter), ['A','E','I','O','U']);
});

import { getAlphabetAudioFallback } from '../src/lib/alphabet.js';

test('recorded alphabet fallback maps every letter to an existing alphabet audio group', () => {
  for (const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') {
    assert.match(getAlphabetAudioFallback(letter), /\\.wav$/);
  }
});

test('recorded word examples use the individual A-E clips when available', () => {
  assert.equal(getAlphabetAudioFallback('A', 'word'), 'a-is-for-apple.wav');
  assert.equal(getAlphabetAudioFallback('E', 'word'), 'e-is-for-egg.wav');
  assert.equal(getAlphabetAudioFallback('Z', 'word'), 'u-v-w-x-y-z.wav');
});
