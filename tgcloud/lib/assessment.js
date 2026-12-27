// Server-only assessment catalogue. Never expose acceptedAnswers to clients.
const STAGES = {
  'pre-a1-alphabet-sounds': {
    createTask: { prompt: 'Write the English alphabet from A to Z in the correct order.', instructionFa: 'حروف الفبای انگلیسی را از A تا Z به ترتیب درست بنویس. می‌توانی بین حروف فاصله یا خط تیره بگذاری.', acceptedAnswers: ['ABCDEFGHIJKLMNOPQRSTUVWXYZ'] },
    assessmentExercises: [
      { id: 'al-t1', prompt: 'How many letters are in the English alphabet?', options: ['24', '26', '28'], acceptedAnswers: ['26'] },
      { id: 'al-t2', prompt: 'Which set contains the five vowel letters?', options: ['A, E, I, O, U', 'B, C, D, F, G', 'A, B, C, D, E'], acceptedAnswers: ['A, E, I, O, U'] },
      { id: 'al-t3', prompt: 'Which letter comes before M?', options: ['L', 'N', 'O'], acceptedAnswers: ['L'] },
      { id: 'al-t4', prompt: 'Which letter does the word APPLE start with?', options: ['A', 'E', 'P'], acceptedAnswers: ['A'] },
      { id: 'al-t5', prompt: 'Which word starts with the letter B?', options: ['Cat', 'Book', 'Dog'], acceptedAnswers: ['Book'] },
    ],
  },
  'a1-sentence-basics': {
    createTask: { prompt: 'Write an original sentence using Subject + Verb + Object. Use a different verb or object from the examples.', instructionFa: 'با ساختار فاعل + فعل + مفعول، یک جمله تازه بنویس.', acceptedAnswers: ['I eat an apple.', 'I read a book.', 'I drink milk.', 'We play football.', 'They like music.'] },
    assessmentExercises: [
      { id: 'sb-t1', prompt: 'Choose the correct sentence.', options: ['Water I drink.', 'I drink water.', 'Drink water I.'], acceptedAnswers: ['I drink water.'] },
      { id: 'sb-t2', prompt: 'Complete: She ___ books.', options: ['read', 'reads', 'reading'], acceptedAnswers: ['reads'] },
      { id: 'sb-t3', prompt: 'Translate: «من شیر می‌نوشم.»', acceptedAnswers: ['I drink milk.'] },
    ],
  },
  'a1-present-simple': {
    createTask: { prompt: 'Write one true sentence about a daily habit using the present simple.', instructionFa: 'یک جمله واقعی درباره عادت روزانه‌ات با حال ساده بنویس.', acceptedAnswers: ['I study every day.', 'I work every day.', 'I drink tea every day.', 'I read every day.', 'She works every day.'] },
    assessmentExercises: [
      { id: 'ps-t1', prompt: 'She ___ English every day.', options: ['study', 'studies', 'studying'], acceptedAnswers: ['studies'] },
      { id: 'ps-t2', prompt: 'Choose the correct sentence.', options: ['He work here.', 'He works here.'], acceptedAnswers: ['He works here.'] },
      { id: 'ps-t3', prompt: 'Complete: They ___ at home.', options: ['works', 'work', 'working'], acceptedAnswers: ['work'] },
    ],
  },
  'a1-negatives-questions': {
    createTask: { prompt: 'Write one question or negative sentence using do or does.', instructionFa: 'با do یا does یک جمله پرسشی یا منفی بساز.', acceptedAnswers: ['Do you like music?', 'Does she work here?', 'I do not drink coffee.', "I don't drink coffee.", 'He does not work here.'] },
    assessmentExercises: [
      { id: 'nq-t1', prompt: '___ she work here?', options: ['Do', 'Does', 'Is'], acceptedAnswers: ['Does'] },
      { id: 'nq-t2', prompt: 'Choose the correct negative sentence.', options: ['He do not work.', 'He does not work.', 'He does not works.'], acceptedAnswers: ['He does not work.'] },
      { id: 'nq-t3', prompt: 'Translate: «آیا تو موسیقی دوست داری؟»', acceptedAnswers: ['Do you like music?'] },
    ],
  },
  'a1-everyday-objects': {
    createTask: { prompt: 'Write a sentence about an object you use every day.', instructionFa: 'درباره وسیله‌ای که هر روز استفاده می‌کنی یک جمله بنویس.', acceptedAnswers: ['This is my phone.', 'I use my phone every day.', 'I have a book.', 'My bag is blue.'] },
    assessmentExercises: [
      { id: 'eo-t1', prompt: 'Complete: This is ___ umbrella.', options: ['a', 'an', 'the'], acceptedAnswers: ['an'] },
      { id: 'eo-t2', prompt: 'Choose the correct sentence.', options: ['I have a phone.', 'I has a phone.'], acceptedAnswers: ['I have a phone.'] },
      { id: 'eo-t3', prompt: 'Complete: These ___ my keys.', options: ['is', 'are'], acceptedAnswers: ['are'] },
    ],
  },
  'a1-family-possessions': {
    createTask: { prompt: 'Write a sentence about a family member or something that belongs to someone.', instructionFa: 'درباره یکی از اعضای خانواده یا وسیله متعلق به کسی جمله بساز.', acceptedAnswers: ['This is my mother.', 'Her name is Sara.', 'This is his bag.', 'My brother is kind.'] },
    assessmentExercises: [
      { id: 'fp-t1', prompt: 'Mina has a sister. ___ sister is kind.', options: ['His', 'Her', 'Your'], acceptedAnswers: ['Her'] },
      { id: 'fp-t2', prompt: 'Ali has a car. It is ___ car.', options: ['his', 'her', 'their'], acceptedAnswers: ['his'] },
      { id: 'fp-t3', prompt: 'Complete: This is Sara___ bag.', options: ["'s", 's', 's\''], acceptedAnswers: ["'s", '’s'] },
    ],
  },
  'a1-home-and-places': {
    createTask: { prompt: 'Write a sentence describing where an object is in your home.', instructionFa: 'جمله‌ای بنویس که جای یک وسیله در خانه را توصیف کند.', acceptedAnswers: ['The book is on the table.', 'My bag is under the chair.', 'The lamp is next to the bed.', 'There is a table in my room.'] },
    assessmentExercises: [
      { id: 'hp-t1', prompt: 'There ___ two chairs in the room.', options: ['is', 'are'], acceptedAnswers: ['are'] },
      { id: 'hp-t2', prompt: 'The book is ___ the table. It touches the top surface.', options: ['under', 'on', 'in'], acceptedAnswers: ['on'] },
      { id: 'hp-t3', prompt: 'Choose the correct sentence.', options: ['There is two chairs.', 'There are two chairs.'], acceptedAnswers: ['There are two chairs.'] },
    ],
  },
};

const CREATE_RULES = {
  'a1-sentence-basics': /^(i|you|we|they|he|she) (drink|read|eat|play|like|use|have|watch|study|work|speak) [a-z]+(?: [a-z]+){0,3}[.!?]?$/i,
  'a1-present-simple': /^(i|you|we|they|he|she) (work|study|read|drink|play|watch|like|use|go|have)(s|es)? (?:every day|at home|english|here|tea|coffee|books|music|to school)[.!?]?$/i,
  'a1-negatives-questions': /^(do you|does he|does she|i do not|i don't|he does not|she does not) (like|work|study|drink|play|watch|use|have) [a-z]+[.!?]?$/i,
  'a1-everyday-objects': /^(this is my|i have a|i use my|my) [a-z]+(?: [a-z]+){0,3}[.!?]?$/i,
  'a1-family-possessions': /^(this is my|my|his|her) (mother|father|brother|sister|family|bag|phone|book)(?: is [a-z]+)?[.!?]?$/i,
  'a1-home-and-places': /^(the [a-z]+ is (in|on|under|next to) the [a-z]+|there is a [a-z]+ in the [a-z]+|there are [a-z]+ [a-z]+)[.!?]?$/i,
};

const normalize = (value) => String(value ?? '').normalize('NFKC').toLowerCase()
  .replace(/[’‘]/g, "'").replace(/[.!?,;:]/g, '').replace(/\s+/g, ' ').trim();

export function getLessonStageData(lessonId) {
  const item = STAGES[lessonId];
  if (!item) return null;
  return {
    createTask: { prompt: item.createTask.prompt, instructionFa: item.createTask.instructionFa },
    assessmentExercises: item.assessmentExercises.map(({ id, prompt, options }) => ({ id, prompt, options: options || null })),
  };
}

export function evaluateCreate(lessonId, answer) {
  const task = STAGES[lessonId]?.createTask;
  if (!task) return { available: false, correct: false };
  const alphabetAnswer = String(answer || '').toUpperCase().replace(/[^A-Z]/g, '');
  const alphabetCorrect = lessonId === 'pre-a1-alphabet-sounds' && alphabetAnswer === 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const correct = alphabetCorrect || task.acceptedAnswers.some((value) => normalize(value) === normalize(answer))
    || Boolean(CREATE_RULES[lessonId]?.test(String(answer || '').trim()));
  return { available: true, correct, expectedAnswer: task.acceptedAnswers[0] };
}

export function evaluateAssessment(lessonId, questionId, answer) {
  const question = STAGES[lessonId]?.assessmentExercises.find((item) => item.id === questionId);
  if (!question) return null;
  const correct = question.acceptedAnswers.some((value) => normalize(value) === normalize(answer));
  return { correct, expectedAnswer: question.acceptedAnswers[0] };
}

export function getAssessmentIds(lessonId) {
  return (STAGES[lessonId]?.assessmentExercises || []).map((item) => item.id);
}

export function getStagePrompt(exerciseId) {
  const value = String(exerciseId || '');
  if (value.startsWith('stage:create:')) {
    return STAGES[value.slice('stage:create:'.length)]?.createTask.prompt || null;
  }
  if (value.startsWith('stage:test:')) {
    const rest = value.slice('stage:test:'.length);
    const splitAt = rest.lastIndexOf(':');
    if (splitAt < 0) return null;
    const lessonId = rest.slice(0, splitAt);
    const questionId = rest.slice(splitAt + 1);
    return STAGES[lessonId]?.assessmentExercises.find((item) => item.id === questionId)?.prompt || null;
  }
  return null;
}
