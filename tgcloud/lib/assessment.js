// Server-only assessment catalogue. Never expose acceptedAnswers to clients.
import { EXPANDED_STAGES } from './expandedCurriculum.js';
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
  'pre-a1-letter-sounds': {
    createTask: { prompt: 'Blend the sounds /m/ + /æ/ + /p/ and write the word.', instructionFa: 'صداهای /m/ + /æ/ + /p/ را به هم وصل کن و کلمه را بنویس.', acceptedAnswers: ['map'] },
    assessmentExercises: [
      { id: 'ph-t1', prompt: 'The name of M is “em”. What sound does it make in map?', options: ['/m/', '/s/', '/t/'], acceptedAnswers: ['/m/'] },
      { id: 'ph-t2', prompt: 'Which word begins with /s/?', options: ['sun', 'map', 'pen'], acceptedAnswers: ['sun'] },
      { id: 'ph-t3', prompt: 'Which short vowel sound is in sit?', options: ['/æ/', '/ɪ/', '/ʌ/'], acceptedAnswers: ['/ɪ/'] },
      { id: 'ph-t4', prompt: 'Blend /p/ + /ɛ/ + /n/.', options: ['pan', 'pen', 'pin'], acceptedAnswers: ['pen'] },
      { id: 'ph-t5', prompt: 'Which word has the same middle vowel sound as map?', options: ['sit', 'cat', 'pen'], acceptedAnswers: ['cat'] },
    ],
  },
  'pre-a1-greetings': {
    createTask: { prompt: 'Write a greeting and ask someone how they are.', instructionFa: 'یک سلام انگلیسی بنویس و حال طرف مقابل را بپرس.', acceptedAnswers: ['Hello. How are you?', 'Hi. How are you?', 'Good morning. How are you?'] },
    assessmentExercises: [
      { id: 'gr-t1', prompt: 'Choose a common greeting.', options: ['Hello', 'Goodbye', 'Sorry'], acceptedAnswers: ['Hello'] },
      { id: 'gr-t2', prompt: 'How do you answer “How are you?”', options: ['I am fine, thank you.', 'My name is Ali.', 'Good night.'], acceptedAnswers: ['I am fine, thank you.'] },
      { id: 'gr-t3', prompt: 'Which phrase is used when leaving?', options: ['Good morning', 'Goodbye', 'Hello'], acceptedAnswers: ['Goodbye'] },
    ],
  },
  'pre-a1-introductions': {
    createTask: { prompt: 'Introduce yourself with your name and where you are from.', instructionFa: 'خودت را با نام و محل زندگی‌ات معرفی کن.', acceptedAnswers: ['My name is Ali. I am from Iran.', 'I am Ahmad. I am from Afghanistan.', 'My name is Sara. I am from Iran.'] },
    assessmentExercises: [
      { id: 'in-t1', prompt: 'Complete: My ___ is Sara.', options: ['name', 'hello', 'good'], acceptedAnswers: ['name'] },
      { id: 'in-t2', prompt: 'Choose the correct way to say your origin.', options: ['I from Iran.', 'I am from Iran.', 'I is from Iran.'], acceptedAnswers: ['I am from Iran.'] },
      { id: 'in-t3', prompt: 'Which question asks for a person’s name?', options: ['How old are you?', 'What is your name?', 'Where are you?'], acceptedAnswers: ['What is your name?'] },
    ],
  },
  'pre-a1-pronouns-to-be': {
    createTask: { prompt: 'Write a sentence using a subject pronoun and am, is or are.', instructionFa: 'با یکی از ضمیرهای فاعلی و am یا is یا are یک جمله بساز.', acceptedAnswers: ['I am a student.', 'She is happy.', 'They are friends.', 'He is a teacher.'] },
    assessmentExercises: [
      { id: 'pt-t1', prompt: 'I ___ a student.', options: ['am', 'is', 'are'], acceptedAnswers: ['am'] },
      { id: 'pt-t2', prompt: 'She ___ happy.', options: ['am', 'is', 'are'], acceptedAnswers: ['is'] },
      { id: 'pt-t3', prompt: 'Choose the correct pronoun for Ali.', options: ['He', 'She', 'They'], acceptedAnswers: ['He'] },
    ],
  },
  'a1-sentence-basics': {
    createTask: { prompt: 'Write one new action sentence using Subject + base Verb + Object. Use I, you, we or they.', instructionFa: 'یک جمله تازه با فاعل I، you، we یا they و الگوی فاعل + فعل ساده + مفعول بنویس.', acceptedAnswers: ['I eat an apple.', 'I read a book.', 'I drink milk.', 'We play football.', 'They like music.'] },
    assessmentExercises: [
      { id: 'sb-t1', prompt: 'Choose the correct sentence.', options: ['Water I drink.', 'I drink water.', 'Drink water I.'], acceptedAnswers: ['I drink water.'] },
      { id: 'sb-t2', prompt: 'Complete: We ___ books.', options: ['read', 'reads', 'reading'], acceptedAnswers: ['read'] },
      { id: 'sb-t3', prompt: 'Translate: «من شیر می‌نوشم.»', acceptedAnswers: ['I drink milk.'] },
      { id: 'sb-t4', prompt: 'Which word is the verb in “They play football”?', options: ['They', 'play', 'football'], acceptedAnswers: ['play'] },
      { id: 'sb-t5', prompt: 'Choose the correct word order.', options: ['She—(not yet)—', 'We study English.', 'English study we.'], acceptedAnswers: ['We study English.'] },
    ],
  },  'a1-present-simple': {
    createTask: { prompt: 'Write one true sentence about a daily habit using the present simple.', instructionFa: 'یک جمله واقعی درباره عادت روزانه‌ات با حال ساده بنویس.', acceptedAnswers: ['I study every day.', 'I work every day.', 'I drink tea every day.', 'I read every day.', 'She works every day.'] },
    assessmentExercises: [
      { id: 'ps-t1', prompt: 'She ___ English every day.', options: ['study', 'studies', 'studying'], acceptedAnswers: ['studies'] },
      { id: 'ps-t2', prompt: 'Choose the correct sentence.', options: ['He work here.', 'He works here.'], acceptedAnswers: ['He works here.'] },
      { id: 'ps-t3', prompt: 'Complete: They ___ at home.', options: ['works', 'work', 'working'], acceptedAnswers: ['work'] },
      { id: 'ps-t4', prompt: 'Choose the correct form: My brother ___ TV.', options: ['watch', 'watches', 'watching'], acceptedAnswers: ['watches'] },
      { id: 'ps-t5', prompt: 'Translate: «من هر روز درس می‌خوانم.»', acceptedAnswers: ['I study every day.'] },
    ],
  },  'a1-negatives-questions': {
    createTask: { prompt: 'Write one question or negative sentence using do or does.', instructionFa: 'با do یا does یک جمله پرسشی یا منفی بساز.', acceptedAnswers: ['Do you like music?', 'Does she work here?', 'I do not drink coffee.', "I don't drink coffee.", 'He does not work here.'] },
    assessmentExercises: [
      { id: 'nq-t1', prompt: '___ she work here?', options: ['Do', 'Does', 'Is'], acceptedAnswers: ['Does'] },
      { id: 'nq-t2', prompt: 'Choose the correct negative sentence.', options: ['He do not work.', 'He does not work.', 'He does not works.'], acceptedAnswers: ['He does not work.'] },
      { id: 'nq-t3', prompt: 'Translate: «آیا تو موسیقی دوست داری؟»', acceptedAnswers: ['Do you like music?'] },
      { id: 'nq-t4', prompt: 'Choose the correct question.', options: ['Does he plays?', 'Does he play?'], acceptedAnswers: ['Does he play?'] },
      { id: 'nq-t5', prompt: 'Complete: We ___ not drink coffee.', options: ['do', 'does'], acceptedAnswers: ['do'] },
    ],
  },  'a1-objects-and-things': {
    createTask: { prompt: 'Write a sentence naming one object or several objects. Use an article or a demonstrative, not possessive words.', instructionFa: 'با a/an یا this/that/these/those یک یا چند وسیله را معرفی کن؛ در این تمرین از واژه‌های مالکیت مثل my و his استفاده نکن.', acceptedAnswers: ['This is a phone.', 'That is a book.', 'I have a book.', 'These are keys.', 'Those are chairs.'] },
    assessmentExercises: [
      { id: 'eo-t1', prompt: 'Complete: This is ___ umbrella.', options: ['a', 'an', 'the'], acceptedAnswers: ['an'] },
      { id: 'eo-t2', prompt: 'Choose the correct sentence.', options: ['I have a phone.', 'I has a phone.'], acceptedAnswers: ['I have a phone.'] },
      { id: 'eo-t3', prompt: 'Complete: These ___ my keys.', options: ['is', 'are'], acceptedAnswers: ['are'] },
    ],
  },
  'a1-family-and-possessives': {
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
  ...EXPANDED_STAGES,
};

const CREATE_RULES = {
  'a1-sentence-basics': /^(i|you|we|they) (drink|read|eat|play|like|use|have|watch|study|work|speak) (?:a|an|the|my|your|our|their)? ?[a-z]+(?: [a-z]+){0,3}[.!?]?$/i,
  'a1-present-simple': /^(?:(?:i|you|we|they) (?:work|study|read|drink|play|watch|like|use|go|have)|(?:he|she|it) (?:works|studies|reads|drinks|plays|watches|likes|uses|goes|has)) (?:every day|at home|english|here|tea|coffee|books|music|to school)[.!?]?$/i,
  'a1-negatives-questions': /^(do you|does he|does she|i do not|i don't|he does not|she does not) (like|work|study|drink|play|watch|use|have) [a-z]+[.!?]?$/i,
  'a1-objects-and-things': /^(?:this is (?:a|an|the)|that is (?:a|an|the)|i have (?:a|an)|these are|those are) [a-z]+(?: [a-z]+){0,3}[.!?]?$/i,
  'a1-family-and-possessives': /^(?:(?:this is|that is) (?:my|your|his|her|our|their) (?:mother|father|brother|sister|family|bag|phone|book)|(?:my|your|his|her|our|their) (?:mother|father|brother|sister|family) is [a-z]+|(?:sara|ali|mina)'s (?:bag|phone|book))[.!?]?$/i,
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
