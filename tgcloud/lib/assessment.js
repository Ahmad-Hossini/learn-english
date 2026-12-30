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
    createTask: { prompt: 'Write a new action sentence using Subject + base Verb + Object. Do not use a third-person subject (he/she/it) yet.', instructionFa: 'با فاعل I یا you یا we یا they یک جمله تازه با فعل ساده و مفعول بساز.', acceptedAnswers: ['I eat an apple.', 'I read a book.', 'I drink milk.', 'We play football.', 'They like music.'] },
    assessmentExercises: [
      { id: 'sb-t1', prompt: 'Choose the correct sentence.', options: ['Water I drink.', 'I drink water.', 'Drink water I.'], acceptedAnswers: ['I drink water.'] },
      { id: 'sb-t2', prompt: 'Complete: We ___ books.', options: ['read', 'reads', 'reading'], acceptedAnswers: ['read'] },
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
  'a1-objects-and-things': {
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
    createTask: { prompt: item.createTask.prompt, instructionFa: item.createTask.instructionFa, explanation: item.createTask.explanation || '', feedbackFa: item.createTask.feedbackFa || '' },
    assessmentExercises: item.assessmentExercises.map(({ id, type, prompt, options, words, explanation, feedbackFa }) => ({ id, type: type || (options ? 'choice' : 'fill'), prompt, options: options || null, words: words || null, explanation: explanation || '', feedbackFa: feedbackFa || '' })),
  };
}

export function evaluateCreate(lessonId, answer) {
  const task = STAGES[lessonId]?.createTask;
  if (!task) return { available: false, correct: false };
  const alphabetAnswer = String(answer || '').toUpperCase().replace(/[^A-Z]/g, '');
  const alphabetCorrect = lessonId === 'pre-a1-alphabet-sounds' && alphabetAnswer === 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  // Phonics blending must be submitted as one complete word, not as separated letter names.
  // General answer normalization removes punctuation, so guard this lesson before normalization.
  const separatedPhonicsLetters = lessonId === 'pre-a1-letter-sounds'
    && /^[a-z](?:[\\s-]+[a-z]){2}$/i.test(String(answer ?? '').trim());
  const correct = !separatedPhonicsLetters && (alphabetCorrect || task.acceptedAnswers.some((value) => normalize(value) === normalize(answer))
    || Boolean(CREATE_RULES[lessonId]?.test(String(answer || '').trim())));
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

STAGES['a1-sentence-basics'].createTask = {"prompt":"Write two action sentences using subject + verb + object.","instructionFa":"دو جمله با الگوی فاعل + فعل + مفعول بنویس.","acceptedAnswers":["I open the door. We watch a film.","You eat an apple. They play football."]};
STAGES['a1-sentence-basics'].assessmentExercises.push(...[{"id":"a1-sentence-basics-final-1","type":"choice","prompt":"Which sentence has the correct word order?","options":["The boy kicks the ball.","The boy the ball kicks."],"acceptedAnswers":["The boy kicks the ball."],"explanation":"Use subject + verb + object.","feedbackFa":"فاعل، سپس فعل و بعد مفعول می‌آید."},{"id":"a1-sentence-basics-final-2","type":"fill","prompt":"My friends ___ English.","acceptedAnswers":["learn"],"explanation":"Use the base verb with friends.","feedbackFa":"با فاعل جمع friends فعل ساده learn می‌آید."},{"id":"a1-sentence-basics-final-3","type":"translate","prompt":"Translate: آن‌ها دروازه را باز می‌کنند.","acceptedAnswers":["They open the door."],"explanation":"They + open + the door.","feedbackFa":"ترتیب جمله They + open + the door است."},{"id":"a1-sentence-basics-final-4","type":"word_order","prompt":"Arrange: dinner / cook / We","words":["dinner","cook","We"],"acceptedAnswers":["We cook dinner."],"explanation":"Start with the subject We.","feedbackFa":"جمله را با فاعل We آغاز کن."}]);

STAGES['a1-present-simple'].createTask = {"prompt":"Write three sentences about daily routines, including one about another person.","instructionFa":"سه جمله درباره کارهای روزمره بنویس؛ یکی درباره شخص دیگری باشد.","acceptedAnswers":["I wake up early. I drink tea. My sister studies English.","I work every day. I read books. My brother plays football."]};
STAGES['a1-present-simple'].assessmentExercises.push(...[{"id":"a1-present-simple-final-1","type":"choice","prompt":"Choose the correct sentence.","options":["My mother cook dinner.","My mother cooks dinner."],"acceptedAnswers":["My mother cooks dinner."],"explanation":"Use -s with she.","feedbackFa":"با فاعل مفرد سوم‌شخص s اضافه می‌شود."},{"id":"a1-present-simple-final-2","type":"fill","prompt":"The bus ___ at seven.","acceptedAnswers":["leaves"],"explanation":"Leave becomes leaves.","feedbackFa":"leave به leaves تبدیل می‌شود."},{"id":"a1-present-simple-final-3","type":"translate","prompt":"Translate: برادرم فوتبال بازی می‌کند.","acceptedAnswers":["My brother plays football."],"explanation":"Use plays with my brother.","feedbackFa":"با my brother از plays استفاده کن."},{"id":"a1-present-simple-final-4","type":"word_order","prompt":"Arrange: usually / she / early / gets up","words":["usually","she","early","gets up"],"acceptedAnswers":["She usually gets up early."],"explanation":"Usually comes before the main verb phrase.","feedbackFa":"usually پیش از عبارت فعلی می‌آید."}]);

STAGES['a1-negatives-questions'].createTask = {"prompt":"Write two questions and two negative sentences using do or does.","instructionFa":"با do یا does دو سؤال و دو جمله منفی بنویس.","acceptedAnswers":["Do you read books? Does he work here? I do not drink coffee. She does not play tennis."]};
STAGES['a1-negatives-questions'].assessmentExercises.push(...[{"id":"a1-negatives-questions-final-1","type":"choice","prompt":"Choose the correct question.","options":["Does your brother work?","Does your brother works?"],"acceptedAnswers":["Does your brother work?"],"explanation":"After does, use the base verb.","feedbackFa":"پس از does فعل ساده می‌آید."},{"id":"a1-negatives-questions-final-2","type":"fill","prompt":"They ___ not speak French.","acceptedAnswers":["do"],"explanation":"Use do with they.","feedbackFa":"با they از do استفاده کن."},{"id":"a1-negatives-questions-final-3","type":"translate","prompt":"Translate: او در این شهر زندگی نمی‌کند.","acceptedAnswers":["He does not live in this city.","She does not live in this city."],"explanation":"Use does not + base verb.","feedbackFa":"از does not و فعل ساده استفاده کن."},{"id":"a1-negatives-questions-final-4","type":"word_order","prompt":"Arrange: Does / your sister / like / music?","words":["Does","your sister","like","music?"],"acceptedAnswers":["Does your sister like music?"],"explanation":"Does comes before the subject.","feedbackFa":"Does پیش از فاعل قرار می‌گیرد."}]);

STAGES['a1-objects-and-things'].createTask = {"prompt":"Describe three everyday objects. Use a/an and a plural noun.","instructionFa":"سه وسیله روزمره را توصیف کن؛ از a/an و یک اسم جمع استفاده کن.","acceptedAnswers":["This is a phone. That is an orange. These are books.","I have a bag. This is an apple. Those are boxes."]};
STAGES['a1-objects-and-things'].assessmentExercises.push(...[{"id":"a1-objects-and-things-final-1","type":"choice","prompt":"Choose the correct phrase.","options":["a university","an university"],"acceptedAnswers":["a university"],"explanation":"University begins with a /y/ sound.","feedbackFa":"university با صدای /ی/ آغاز می‌شود."},{"id":"a1-objects-and-things-final-2","type":"fill","prompt":"One child, two ___.","acceptedAnswers":["children"],"explanation":"Child has an irregular plural.","feedbackFa":"جمع child بی‌قاعده و children است."},{"id":"a1-objects-and-things-final-3","type":"translate","prompt":"Translate: آن‌ها سه جعبه هستند.","acceptedAnswers":["They are three boxes."],"explanation":"The plural of box is boxes.","feedbackFa":"جمع box به صورت boxes است."},{"id":"a1-objects-and-things-final-4","type":"word_order","prompt":"Arrange: those / are / my / shoes","words":["those","are","my","shoes"],"acceptedAnswers":["Those are my shoes."],"explanation":"Those is plural, so use are.","feedbackFa":"Those جمع است و با are می‌آید."}]);

STAGES['a1-family-and-possessives'].createTask = {"prompt":"Write three sentences about family using possessive words and one name + 's.","instructionFa":"سه جمله درباره خانواده با واژه‌های ملکی و یک نام همراه 's بنویس.","acceptedAnswers":["My mother is kind. His name is Ali. Sara's brother is a student.","My father is tall. Her name is Mina. Ahmad's sister is happy."]};
STAGES['a1-family-and-possessives'].assessmentExercises.push(...[{"id":"a1-family-and-possessives-final-1","type":"choice","prompt":"Nadia is a girl. This is ___ father.","options":["his","her","their"],"acceptedAnswers":["her"],"explanation":"Use her for a girl or woman.","feedbackFa":"برای Nadia از her استفاده کن."},{"id":"a1-family-and-possessives-final-2","type":"fill","prompt":"Ali and Sara love ___ parents.","acceptedAnswers":["their"],"explanation":"Their shows plural possession.","feedbackFa":"their مالکیت جمع را نشان می‌دهد."},{"id":"a1-family-and-possessives-final-3","type":"translate","prompt":"Translate: نام خواهر علی مریم است.","acceptedAnswers":["Ali's sister's name is Maryam."],"explanation":"Use 's to show possession.","feedbackFa":"برای مالکیت از 's استفاده کن."},{"id":"a1-family-and-possessives-final-4","type":"word_order","prompt":"Arrange: is / our / teacher / kind","words":["is","our","teacher","kind"],"acceptedAnswers":["Our teacher is kind."],"explanation":"Our comes before teacher.","feedbackFa":"our پیش از teacher می‌آید."}]);

STAGES['pre-a1-alphabet-sounds'].createTask = {"prompt":"Write the English alphabet from A to Z.","instructionFa":"الفبای انگلیسی را از A تا Z بنویس.","acceptedAnswers":["ABCDEFGHIJKLMNOPQRSTUVWXYZ"]};
STAGES['pre-a1-alphabet-sounds'].assessmentExercises.push(...[{"id":"pre-a1-alphabet-sounds-final-1","type":"choice","prompt":"How many letters are in the English alphabet?","options":["24","26","28"],"acceptedAnswers":["26"],"explanation":"There are 26 letters.","feedbackFa":"الفبای انگلیسی ۲۶ حرف دارد."},{"id":"pre-a1-alphabet-sounds-final-2","type":"fill","prompt":"Which letter comes after M?","acceptedAnswers":["N"],"explanation":"N follows M.","feedbackFa":"N پس از M می‌آید."},{"id":"pre-a1-alphabet-sounds-final-3","type":"choice","prompt":"Which group contains only vowels?","options":["A, E, I, O, U","B, C, D, F, G"],"acceptedAnswers":["A, E, I, O, U"],"explanation":"The five vowels are A, E, I, O and U.","feedbackFa":"پنج واکه A، E، I، O و U هستند."},{"id":"pre-a1-alphabet-sounds-final-4","type":"word_order","prompt":"Arrange: C / A / B","words":["C","A","B"],"acceptedAnswers":["A B C","ABC"],"explanation":"The alphabet begins A, B, C.","feedbackFa":"الفبا با A، B، C آغاز می‌شود."}]);

STAGES['pre-a1-letter-sounds'].createTask = {"prompt":"Blend /m/ + /æ/ + /p/ and write one more CVC word.","instructionFa":"صداها را ترکیب کن و map و یک کلمه سه‌حرفی دیگر بنویس.","acceptedAnswers":["map; cat","map; pen"]};
STAGES['pre-a1-letter-sounds'].assessmentExercises.push(...[{"id":"pre-a1-letter-sounds-final-1","type":"choice","prompt":"What sound does M make in map?","options":["/m/","/s/","/t/"],"acceptedAnswers":["/m/"],"explanation":"M represents /m/ in map.","feedbackFa":"M در map صدای /m/ دارد."},{"id":"pre-a1-letter-sounds-final-2","type":"fill","prompt":"Blend /s/ + /ʌ/ + /n/.","acceptedAnswers":["sun"],"explanation":"The sounds make sun.","feedbackFa":"این صداها sun را می‌سازند."},{"id":"pre-a1-letter-sounds-final-3","type":"choice","prompt":"Which word has the short /ɪ/ sound?","options":["sit","map","pen"],"acceptedAnswers":["sit"],"explanation":"Sit contains /ɪ/.","feedbackFa":"در sit صدای /ɪ/ وجود دارد."},{"id":"pre-a1-letter-sounds-final-4","type":"word_order","prompt":"Arrange the sounds: /p/ + /ɛ/ + /n/","words":["/p/ + /ɛ/ + /n/"],"acceptedAnswers":["/p/ /ɛ/ /n/"],"explanation":"Blend left to right to make pen.","feedbackFa":"صداها را از چپ به راست ترکیب کن."}]);

STAGES['pre-a1-greetings'].createTask = {"prompt":"Write a greeting, ask how someone is, and answer.","instructionFa":"سلام کن، حال کسی را بپرس و پاسخ بده.","acceptedAnswers":["Hello. How are you? I am fine, thank you.","Hi. How are you? I am good, thanks."]};
STAGES['pre-a1-greetings'].assessmentExercises.push(...[{"id":"pre-a1-greetings-final-1","type":"choice","prompt":"Which phrase is used when leaving?","options":["Hello","Goodbye","Good morning"],"acceptedAnswers":["Goodbye"],"explanation":"Goodbye is used when leaving.","feedbackFa":"برای خداحافظی از Goodbye استفاده می‌شود."},{"id":"pre-a1-greetings-final-2","type":"fill","prompt":"Good ___! (morning / book)","acceptedAnswers":["morning"],"explanation":"Good morning is used in the morning.","feedbackFa":"Good morning برای صبح است."},{"id":"pre-a1-greetings-final-3","type":"translate","prompt":"Translate: از آشنایی با تو خوشحالم.","acceptedAnswers":["Nice to meet you."],"explanation":"This is a polite meeting expression.","feedbackFa":"این عبارت برای آشنایی مؤدبانه است."},{"id":"pre-a1-greetings-final-4","type":"word_order","prompt":"Arrange: are / How / you?","words":["are","How","you?"],"acceptedAnswers":["How are you?"],"explanation":"Start with How.","feedbackFa":"سؤال را با How آغاز کن."}]);

STAGES['pre-a1-introductions'].createTask = {"prompt":"Introduce yourself with your name, age and country.","instructionFa":"با نام، سن و کشور خودت را معرفی کن.","acceptedAnswers":["My name is Ali. I am 20 years old. I am from Iran.","My name is Sara. I am 18 years old. I am from Afghanistan."]};
STAGES['pre-a1-introductions'].assessmentExercises.push(...[{"id":"pre-a1-introductions-final-1","type":"choice","prompt":"Which question asks for your name?","options":["What is your name?","How old are you?"],"acceptedAnswers":["What is your name?"],"explanation":"This question asks for a name.","feedbackFa":"این سؤال نام را می‌پرسد."},{"id":"pre-a1-introductions-final-2","type":"fill","prompt":"I am ___ Iran.","acceptedAnswers":["from"],"explanation":"Use from for origin.","feedbackFa":"برای بیان محل تولد یا کشور از from استفاده کن."},{"id":"pre-a1-introductions-final-3","type":"translate","prompt":"Translate: من ۲۰ ساله هستم.","acceptedAnswers":["I am 20 years old.","I am twenty years old."],"explanation":"Use I am + age + years old.","feedbackFa":"از الگوی I am + سن + years old استفاده کن."},{"id":"pre-a1-introductions-final-4","type":"word_order","prompt":"Arrange: live / I / in / London","words":["live","I","in","London"],"acceptedAnswers":["I live in London."],"explanation":"Use subject + verb + place.","feedbackFa":"فاعل، فعل و سپس مکان می‌آید."}]);

STAGES['pre-a1-pronouns-to-be'].createTask = {"prompt":"Write three sentences using different pronouns with am, is or are.","instructionFa":"سه جمله با ضمیرهای متفاوت و am، is یا are بنویس.","acceptedAnswers":["I am a student. She is happy. They are friends.","I am ready. He is a teacher. We are here."]};
CREATE_RULES['pre-a1-greetings'] = /^(hello|hi|good morning)[.!]? how are you\? (i am|i'm) (fine|good)[,!]? (thank you|thanks)[.!]?$/i;
CREATE_RULES['pre-a1-introductions'] = /^my name is [a-z]+[.!]? i am (?:\d+|[a-z]+) years old[.!]? i am from [a-z ]+[.!]?$/i;
CREATE_RULES['pre-a1-pronouns-to-be'] = /^(i am|you are|we are|they are|he is|she is|it is) [a-z]+(?: [a-z]+){0,3}[.!?]?$/i;
STAGES['pre-a1-pronouns-to-be'].assessmentExercises.push(...[{"id":"pre-a1-pronouns-to-be-final-1","type":"choice","prompt":"Choose the correct sentence.","options":["They is happy.","They are happy."],"acceptedAnswers":["They are happy."],"explanation":"Use are with they.","feedbackFa":"با they از are استفاده کن."},{"id":"pre-a1-pronouns-to-be-final-2","type":"fill","prompt":"He ___ my brother.","acceptedAnswers":["is"],"explanation":"Use is with he.","feedbackFa":"با he از is استفاده کن."},{"id":"pre-a1-pronouns-to-be-final-3","type":"translate","prompt":"Translate: ما دوست هستیم.","acceptedAnswers":["We are friends."],"explanation":"Use are with we.","feedbackFa":"با we از are استفاده کن."},{"id":"pre-a1-pronouns-to-be-final-4","type":"word_order","prompt":"Arrange: is / She / kind","words":["is","She","kind"],"acceptedAnswers":["She is kind."],"explanation":"The subject comes before is.","feedbackFa":"فاعل پیش از is قرار می‌گیرد."}]);

for (const lessonId of ['a1-sentence-basics','a1-present-simple','a1-negatives-questions','a1-objects-and-things','a1-family-and-possessives','pre-a1-alphabet-sounds','pre-a1-letter-sounds','pre-a1-greetings','pre-a1-introductions','pre-a1-pronouns-to-be']) {
  const task = STAGES[lessonId].createTask;
  task.explanation = 'Use the lesson pattern to create your own answer. Check the subject, word order and grammar before submitting.';
  task.feedbackFa = 'از الگوی درس برای ساخت پاسخ خودت استفاده کن. پیش از ارسال، فاعل، ترتیب کلمات و دستور زبان را بررسی کن.';
}
