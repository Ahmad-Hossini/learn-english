// Canonical server-side lesson catalogue. Answer keys are never returned by getLessons.
export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
export const LESSONS = [
  {
    id: 'a1-sentence-basics', level: 'A1', order: 1, title: 'Build your first sentence',
    titleFa: 'اولین جمله‌ات را بساز', description: 'Learn the pattern: subject + verb + object.',
    duration: 5, pattern: 'Subject + Verb + Object',
    explanation: 'A simple English sentence usually starts with the subject, then the verb, then the object.',
    examples: [{ en: 'I drink water.', fa: 'من آب می‌نوشم.', pronunciationFa: 'آی درینک واتِر' }, { en: 'She reads books.', fa: 'او کتاب می‌خواند.', pronunciationFa: 'شی ریدز بوکس' }],
    vocabulary: [{ word: 'drink', meaning: 'نوشیدن', example: 'I drink water.', examplePronunciationFa: 'آی درینک واتِر' }, { word: 'read', meaning: 'خواندن', example: 'I read a book.', examplePronunciationFa: 'آی رید اَ بوک' }, { word: 'water', meaning: 'آب', example: 'We need water.', examplePronunciationFa: 'وی نید واتِر' }],
    exercises: [
      { id: 'a1-sb-01', type: 'word_order', prompt: 'Put the words in the correct order.', instructionFa: 'کلمات را به ترتیب درست بچین.', words: ['water', 'I', 'drink'], acceptedAnswers: ['I drink water.'], explanation: 'Start with I, then drink, and finish with water.' },
      { id: 'a1-sb-02', type: 'translate', prompt: 'Translate: «من کتاب می‌خوانم.»', instructionFa: 'جمله را به انگلیسی ترجمه کن.', acceptedAnswers: ['I read a book.', 'I read books.'], explanation: 'Use subject + verb + object: I + read + a book.' },
      { id: 'a1-sb-03', type: 'choice', prompt: 'Choose the correct sentence.', instructionFa: 'جمله درست را انتخاب کن.', options: [{ value: 'Water drink I.', label: 'Water drink I.' }, { value: 'I drink water.', label: 'I drink water.' }, { value: 'Drink I water.', label: 'Drink I water.' }], acceptedAnswers: ['I drink water.'], explanation: 'The normal order is subject, verb, object.' }
    ]
  },
  {
    id: 'a1-present-simple', level: 'A1', order: 2, title: 'Talk about daily life',
    titleFa: 'درباره زندگی روزمره صحبت کن', description: 'Use the present simple for habits and facts.',
    duration: 6, pattern: 'Subject + Verb (+ s/es for he, she, it)',
    explanation: 'Use the present simple for routines. With he, she or it, most verbs take -s or -es.',
    examples: [{ en: 'I work every day.', fa: 'من هر روز کار می‌کنم.', pronunciationFa: 'آی وِرک اِوری دِی' }, { en: 'She works every day.', fa: 'او هر روز کار می‌کند.', pronunciationFa: 'شی وِرکس اِوری دِی' }],
    vocabulary: [{ word: 'work', meaning: 'کار کردن', example: 'They work here.', examplePronunciationFa: 'ذِی وِرک هیر' }, { word: 'study', meaning: 'درس خواندن', example: 'He studies English.', examplePronunciationFa: 'هی اِستادیز اینگلیش' }, { word: 'every day', meaning: 'هر روز', example: 'I practise every day.', examplePronunciationFa: 'آی پرَکتیس اِوری دِی' }],
    exercises: [
      { id: 'a1-ps-01', type: 'fill', prompt: 'She ___ English every day. (study)', instructionFa: 'جای خالی را کامل کن.', acceptedAnswers: ['studies'], explanation: 'With she, study changes to studies.' },
      { id: 'a1-ps-02', type: 'choice', prompt: 'Choose the correct sentence.', instructionFa: 'جمله درست را انتخاب کن.', options: [{ value: 'He work here.', label: 'He work here.' }, { value: 'He works here.', label: 'He works here.' }], acceptedAnswers: ['He works here.'], explanation: 'Add -s to most verbs after he, she and it.' },
      { id: 'a1-ps-03', type: 'translate', prompt: 'Translate: «او هر روز کار می‌کند.»', instructionFa: 'به انگلیسی ترجمه کن.', acceptedAnswers: ['She works every day.', 'He works every day.'], explanation: 'Use works with he or she in the present simple.' }
    ]
  },
  {
    id: 'a1-negatives-questions', level: 'A1', order: 3, title: 'Make questions and negatives',
    titleFa: 'سؤال و جمله منفی بساز', description: 'Use do and does for simple present questions and negatives.',
    duration: 7, pattern: 'Do/Does + Subject + Base Verb?',
    explanation: 'Use do not with I, you, we and they. Use does not with he, she and it. After does, use the base verb.',
    examples: [{ en: 'I do not drink coffee.', fa: 'من قهوه نمی‌نوشم.', pronunciationFa: 'آی دو نات درینک کافی' }, { en: 'Does she work here?', fa: 'آیا او اینجا کار می‌کند؟', pronunciationFa: 'داز شی وِرک هیر' }],
    vocabulary: [{ word: 'coffee', meaning: 'قهوه', example: 'I drink coffee.', examplePronunciationFa: 'آی درینک کافی' }, { word: 'live', meaning: 'زندگی کردن', example: 'Where do you live?', examplePronunciationFa: 'وِر دو یو لیو' }, { word: 'like', meaning: 'دوست داشتن', example: 'Do you like music?', examplePronunciationFa: 'دو یو لایک میوزیک' }],
    exercises: [
      { id: 'a1-nq-01', type: 'word_order', prompt: 'Make a negative sentence.', instructionFa: 'یک جمله منفی بساز.', words: ['coffee', 'I', 'do not', 'drink'], acceptedAnswers: ['I do not drink coffee.', "I don't drink coffee."], explanation: 'Use do not before the base verb.' },
      { id: 'a1-nq-02', type: 'fill', prompt: '___ she work here? (Do / Does)', instructionFa: 'گزینه درست را بنویس.', acceptedAnswers: ['Does'], explanation: 'Use does with she, he and it.' },
      { id: 'a1-nq-03', type: 'translate', prompt: 'Translate: «آیا تو انگلیسی دوست داری؟»', instructionFa: 'به انگلیسی ترجمه کن.', acceptedAnswers: ['Do you like English?'], explanation: 'Start a present simple question with Do + subject + base verb.' }
    ]
  }
];
export function getPublicLessons() {
  return LESSONS.map(({ exercises, ...lesson }) => ({
    ...lesson,
    exercises: exercises.map(({ acceptedAnswers, ...exercise }) => exercise)
  }));
}
export function findExercise(id) {
  for (const lesson of LESSONS) {
    const exercise = lesson.exercises.find((item) => item.id === id);
    if (exercise) return { lesson, exercise };
  }
  return null;
}

export function isLessonUnlocked(lesson, completedLessonIds) {
  const ordered = LESSONS.filter((item) => item.level === lesson.level).sort((a, b) => a.order - b.order);
  const index = ordered.findIndex((item) => item.id === lesson.id);
  return index <= 0 || completedLessonIds.has(ordered[index - 1].id);
}
