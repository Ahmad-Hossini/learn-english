import test from 'node:test';
import assert from 'node:assert/strict';
import { getLessonImageSources } from '../src/lib/lessonImages.js';

test('lesson images use an image proxy first and a direct fallback', () => {
  const [primary, fallback] = getLessonImageSources('apple');
  assert.match(primary, /^https:\\/\\/images\\.weserv\\.nl\\//);
  assert.match(primary, /loremflickr/);
  assert.match(fallback, /^https:\\/\\/loremflickr\\.com\\//);
  assert.match(primary, /lock=/);
});

test('lesson image source generation handles empty and non-Latin vocabulary safely', () => {
  assert.deepEqual(getLessonImageSources(''), ['', '']);
  const [primary, fallback] = getLessonImageSources('خانه و خانواده');
  assert.match(primary, /^https:\\/\\/images\\.weserv\\.nl\\//);
  assert.match(fallback, /^https:\\/\\/loremflickr\\.com\\//);
});

test('lesson image URLs are deterministic and bounded', () => {
  assert.deepEqual(getLessonImageSources('daily routine'), getLessonImageSources('daily routine'));
  assert.ok(getLessonImageSources('a'.repeat(200))[0].length < 400);
});
