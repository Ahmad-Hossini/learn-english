// Local, same-origin illustrations for the complete current lesson vocabulary.
const IMAGE_BY_WORD = Object.freeze({
  // Home and everyday objects
  table:'table', desk:'table', room:'room', bedroom:'room', bed:'bed', chair:'chair', kitchen:'kitchen', fridge:'kitchen', bag:'travel', box:'book', key:'idea', phone:'speech', pen:'book', book:'book', map:'travel',
  // Food, animals and nature
  apple:'apple', egg:'apple', water:'kitchen', coffee:'kitchen', cat:'animal', dog:'animal', sun:'sun', hot:'sun', fish:'animal', ship:'travel', flag:'city', men:'person', thin:'idea', stop:'travel',
  // People and learning
  student:'school', mother:'person', father:'person', brother:'person', sister:'person', name:'person', i:'person', age:'person', country:'city', city:'city', I:'person', you:'person', he:'person', she:'person', we:'person', they:'person', it:'idea',
  // Actions and daily routines
  drink:'kitchen', read:'book', work:'school', study:'school', 'every day':'time', live:'city', like:'speech', sit:'person', hello:'speech', hi:'speech', 'good morning':'sun', 'good evening':'sun', thanks:'speech', goodbye:'speech',
  // Time, travel and events
  yesterday:'time', visited:'travel', went:'travel', had:'time', 'last night':'time', plan:'idea', tonight:'time', help:'speech', please:'speech', travel:'travel', currently:'time', outside:'city', stay:'room', prepare:'school', temporary:'time',
  // Description and comparison
  wider:'city', comfortable:'chair', faster:'travel', crowded:'city', expensive:'idea', quantity:'idea', enough:'idea', 'a few':'idea', 'a little':'idea',
  // Abstract / communication concepts
  obligation:'idea', advice:'speech', possible:'idea', must:'idea', perhaps:'idea', condition:'idea', result:'idea', miss:'travel', arrive:'travel', join:'speech',
  experience:'travel', ever:'time', twice:'time', recently:'time', achievement:'school', prefer:'speech', flexible:'idea', although:'speech', however:'speech', evidence:'school',
  cancelled:'time', schedule:'time', contact:'speech', instead:'idea', solution:'idea', intention:'idea', arrangement:'time', prediction:'idea', goal:'school', improve:'school', argue:'speech', admittedly:'speech', nevertheless:'speech', justified:'idea', unlikely:'idea', alternative:'idea', outcome:'idea', regret:'person', suppose:'idea', conduct:'school', survey:'school', publish:'book', suggest:'speech', revise:'book', highlight:'book', whereas:'speech', 'taken together':'idea', factor:'idea', overall:'idea'
});

const IMAGE_PATHS = Object.freeze({
  table:'/images/lessons/table.svg', room:'/images/lessons/room.svg', bed:'/images/lessons/bed.svg', chair:'/images/lessons/chair.svg',
  apple:'/images/lessons/apple.svg', animal:'/images/lessons/animal.svg', book:'/images/lessons/book.svg', person:'/images/lessons/person.svg',
  city:'/images/lessons/city.svg', kitchen:'/images/lessons/kitchen.svg', travel:'/images/lessons/travel.svg', sun:'/images/lessons/sun.svg',
  speech:'/images/lessons/speech.svg', time:'/images/lessons/time.svg', idea:'/images/lessons/idea.svg', school:'/images/lessons/school.svg'
});

export function getLessonImageSources(value) {
  const word = String(value || '').trim().toLocaleLowerCase('en').replace(/[^\\p{L}\\p{N}]+/gu, ' ').trim();
  if (!word) return ['', ''];
  const key = IMAGE_BY_WORD[word] || IMAGE_BY_WORD[word.split(' ')[0]];
  return key && IMAGE_PATHS[key] ? [IMAGE_PATHS[key], ''] : ['', ''];
}

export const LESSON_IMAGE_WORDS = Object.freeze(Object.keys(IMAGE_BY_WORD));
