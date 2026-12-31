// Bundled lesson visuals are served by the app itself. No third-party image
// host, proxy, tracking URL, or network dependency is used at runtime.
const LESSON_IMAGES = Object.freeze({
  table: '/images/lessons/table.svg',
  desk: '/images/lessons/table.svg',
  room: '/images/lessons/room.svg',
  bedroom: '/images/lessons/room.svg',
  bed: '/images/lessons/bed.svg',
  chair: '/images/lessons/chair.svg',
});

export function getLessonImageSources(value) {
  const word = String(value || '')
    .trim()
    .toLocaleLowerCase('en')
    .replace(/[^\\p{L}\\p{N}]+/gu, ' ')
    .trim();
  if (!word) return ['', ''];
  const key = word.split(' ')[0];
  const source = LESSON_IMAGES[word] || LESSON_IMAGES[key] || '';
  return [source, ''];
}

export const LESSON_IMAGE_WORDS = Object.freeze(Object.keys(LESSON_IMAGES));
