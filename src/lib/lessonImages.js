// Only map a word when the bundled illustration depicts that word or its direct meaning.
// Abstract grammar/function words intentionally have no image; a generic category picture is misleading.
const WORD_ASSETS = Object.freeze({
  table: '/images/lessons/table.svg',
  desk: '/images/lessons/table.svg',
  chair: '/images/lessons/chair.svg',
  bed: '/images/lessons/bed.svg',
  room: '/images/lessons/room.svg',
  bedroom: '/images/lessons/room.svg',
  apple: '/images/lessons/apple.svg',
  egg: '/images/lessons/egg.svg',
  water: '/images/lessons/water.svg',
  coffee: '/images/lessons/coffee.svg',
  cat: '/images/lessons/cat.svg',
  dog: '/images/lessons/dog.svg',
  book: '/images/lessons/book.svg',
  read: '/images/lessons/book.svg',
  pen: '/images/lessons/pen.svg',
  map: '/images/lessons/map.svg',
  ship: '/images/lessons/ship.svg',
  flag: '/images/lessons/flag.svg',
  sun: '/images/lessons/sun.svg',
  hot: '/images/lessons/thermometer.svg',
  fridge: '/images/lessons/fridge.svg',
  city: '/images/lessons/city.svg',
  student: '/images/lessons/student.svg',
  mother: '/images/lessons/family.svg',
  father: '/images/lessons/family.svg',
  brother: '/images/lessons/family.svg',
  sister: '/images/lessons/family.svg',
  phone: '/images/lessons/object.svg',
});

const NO_IMAGE_WORDS = Object.freeze([
  'drink','work','study','every day','live','like','sit','men','thin','stop',
  'hello','hi','good morning','good evening','thanks','goodbye','name','age',
  'country','i','you','he','she','we','they','it','bag','key','box','kitchen',
  'yesterday','visited','went','had','last night','plan','tonight','help','please',
  'travel','currently','outside','stay','prepare','temporary','wider','comfortable',
  'faster','crowded','expensive','quantity','enough','a few','a little',
  'obligation','advice','possible','must','perhaps','condition','result','miss',
  'arrive','join','experience','ever','twice','recently','achievement','prefer',
  'flexible','although','however','evidence','cancelled','schedule','contact',
  'instead','solution','intention','arrangement','prediction','goal','improve',
  'argue','admittedly','nevertheless','justified','unlikely','alternative',
  'outcome','regret','suppose','conduct','survey','publish','suggest','revise',
  'highlight','whereas','taken together','factor','overall',
]);

export function normalizeLessonWord(value) {
  return String(value || '').trim().toLocaleLowerCase('en')
    .replace(/[^\\p{L}\\p{N}]+/gu, ' ').trim();
}

export function getLessonImageSources(value) {
  const word = normalizeLessonWord(value);
  const source = WORD_ASSETS[word] || '';
  return source ? [source, ''] : ['', ''];
}

export const LESSON_IMAGE_WORDS = Object.freeze(Object.keys(WORD_ASSETS));
export const LESSON_IMAGE_ASSETS = WORD_ASSETS;
export { NO_IMAGE_WORDS };
