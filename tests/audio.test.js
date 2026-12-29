import test from 'node:test';
import assert from 'node:assert/strict';
import { audioFileName, audioUrl } from '../src/lib/audio.js';
import { LESSONS } from '../tgcloud/lib/content.js';
test('audio asset names are stable and URL-safe', () => {
  assert.equal(audioFileName('I drink water.'), 'i-drink-water.mp3');
  assert.equal(audioUrl('Does she work here?'), '/audio/does-she-work-here.mp3');
});
test('long lesson sentences receive deterministic safe filenames', () => {
  const sentence = 'A very long instructional sentence '.repeat(12);
  assert.equal(audioFileName(sentence), audioFileName(sentence));
  assert.ok(audioFileName(sentence).length < 120);
});
test('every published lesson example and vocabulary phrase has a Persian pronunciation guide', () => {
  for (const lesson of LESSONS) {
    for (const example of lesson.examples || []) assert.ok(example.pronunciationFa, 'Missing example pronunciation: ' + lesson.id + ' / ' + example.en);
    for (const word of lesson.vocabulary || []) assert.ok(word.examplePronunciationFa, 'Missing vocabulary pronunciation: ' + lesson.id + ' / ' + word.example);
  }
});
