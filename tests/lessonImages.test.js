import test from 'node:test';
import assert from 'node:assert/strict';
import { getLessonImageSources, LESSON_IMAGE_WORDS } from '../src/lib/lessonImages.js';

test('core room vocabulary resolves to bundled same-origin images', () => {
  for (const word of ['table', 'room', 'bed', 'chair']) {
    const [primary, fallback] = getLessonImageSources(word);
    assert.ok(primary.startsWith('/images/lessons/'));
    assert.ok(primary.endsWith('.svg'));
    assert.equal(fallback, '');
  }
});

test('common room vocabulary aliases use the bundled visual library', () => {
  assert.equal(getLessonImageSources('bedroom')[0], '/images/lessons/room.svg');
  assert.equal(getLessonImageSources('desk')[0], '/images/lessons/table.svg');
  assert.ok(LESSON_IMAGE_WORDS.includes('chair'));
});

test('unknown and empty words never generate unreliable third-party URLs', () => {
  assert.deepEqual(getLessonImageSources(''), ['', '']);
  assert.deepEqual(getLessonImageSources('unmapped vocabulary'), ['', '']);
  assert.deepEqual(getLessonImageSources('خانه'), ['', '']);
});
