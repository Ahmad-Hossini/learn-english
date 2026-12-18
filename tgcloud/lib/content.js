// Canonical server-side lesson catalogue. Answer keys are never returned by getLessons.
export const LEVELS = ['PRE-A1', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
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
  },

  {
    id: 'pre-a1-alphabet-sounds', level: 'PRE-A1', order: 1, title: 'Learn the English alphabet',
    titleFa: 'الفبای انگلیسی را یاد بگیر', description: 'Recognise the 26 letters and practise their names and first words.', descriptionFa: '۲۶ حرف انگلیسی را بشناس و نام آن‌ها و چند واژه ساده را تمرین کن.',
    duration: 8, pattern: 'Letter name + first word', patternFa: 'نام حرف + واژه نمونه',
    explanation: 'English has 26 letters. Learn their names in small groups. A letter name is not always the same as the sound it makes inside a word. Listen, repeat, and notice the first sound in each example.', explanationFa: 'الفبای انگلیسی ۲۶ حرف دارد. نام حروف را در گروه‌های کوچک یاد بگیر. نام یک حرف همیشه با صدایی که داخل کلمه می‌سازد یکسان نیست. گوش بده، تکرار کن و به صدای آغازین هر واژه توجه کن.',
    examples: [
      { en: 'A, B, C, D, E.', fa: 'اِی، بی، سی، دی، ای.', pronunciationFa: 'اِی، بی، سی، دی، ای' },
      { en: 'F, G, H, I, J.', fa: 'اِف، جی، اِیچ، آی، جِی.', pronunciationFa: 'اِف، جی، اِیچ، آی، جِی' },
      { en: 'K, L, M, N, O.', fa: 'کِی، اِل، اِم، اِن، اُو.', pronunciationFa: 'کِی، اِل، اِم، اِن، اُو' },
      { en: 'P, Q, R, S, T.', fa: 'پی، کیو، آر، اِس، تی.', pronunciationFa: 'پی، کیو، آر، اِس، تی' },
      { en: 'U, V, W, X, Y, Z.', fa: 'یو، وی، دابِل‌یو، اِکس، وای، زِد.', pronunciationFa: 'یو، وی، دابِل‌یو، اِکس، وای، زِد' },
      { en: 'A is for apple.', fa: 'A برای کلمه سیب است.', pronunciationFa: 'اِی ایز فور اَپِل' }
    ],
    vocabulary: [
      { word: 'apple', meaning: 'سیب', example: 'A is for apple.', examplePronunciationFa: 'اِی ایز فور اَپِل' },
      { word: 'book', meaning: 'کتاب', example: 'This is a book.', examplePronunciationFa: 'ذیس ایز اَ بوک' },
      { word: 'cat', meaning: 'گربه', example: 'I see a cat.', examplePronunciationFa: 'آی سی اَ کَت' },
      { word: 'dog', meaning: 'سگ', example: 'The dog is big.', examplePronunciationFa: 'ذِ داگ ایز بیگ' },
      { word: 'egg', meaning: 'تخم‌مرغ', example: 'This is an egg.', examplePronunciationFa: 'ذیس ایز اَن اِگ' }
    ],
    exercises: [
      { id: 'pre-a1-al-01', type: 'choice', prompt: 'Which letter comes after B?', instructionFa: 'کدام حرف بعد از B می‌آید؟', options: [{ value: 'A', label: 'A' }, { value: 'C', label: 'C' }, { value: 'D', label: 'D' }], acceptedAnswers: ['C'], explanation: 'The alphabet order is A, B, C, D.' },
      { id: 'pre-a1-al-02', type: 'fill', prompt: 'Spell CAT: C - A - ___.', instructionFa: 'حرف آخر کلمه CAT را بنویس.', acceptedAnswers: ['T'], explanation: 'CAT is spelled C - A - T.' },
      { id: 'pre-a1-al-03', type: 'word_order', prompt: 'Put the words in the correct order.', instructionFa: 'کلمات را به ترتیب درست بچین.', words: ['apple.', 'is', 'A', 'for'], acceptedAnswers: ['A is for apple.'], explanation: 'A is for apple. is a simple way to connect a letter with a word.' }
    ]
  },
  {
    id: 'pre-a1-greetings', level: 'PRE-A1', order: 2, title: 'Say hello and goodbye',
    titleFa: 'سلام و خداحافظی کن', description: 'Use common greetings and answer a simple question about how you are.', descriptionFa: 'با عبارت‌های رایج سلام و احوالپرسی کن و به سؤال ساده درباره حالت پاسخ بده.',
    duration: 7, pattern: 'Greeting + short response', patternFa: 'سلام + پاسخ کوتاه',
    explanation: 'Use Hello or Hi to greet someone. Good morning is used in the morning. Good evening is used when you meet someone in the evening. Good night is usually used when leaving or going to sleep.', explanationFa: 'برای سلام کردن از Hello یا Hi استفاده کن. Good morning برای صبح است. Good evening هنگام دیدار در عصر استفاده می‌شود. Good night معمولاً هنگام خداحافظی در پایان شب یا پیش از خواب گفته می‌شود.',
    examples: [
      { en: 'Hello!', fa: 'سلام!', pronunciationFa: 'هِلو' },
      { en: 'Hi! How are you?', fa: 'سلام! حالت چطوره؟', pronunciationFa: 'های! هاو آر یو؟' },
      { en: 'I am fine, thank you.', fa: 'من خوبم، ممنون.', pronunciationFa: 'آی اَم فاین، ثَنک یو' },
      { en: 'Nice to meet you.', fa: 'از آشنایی با تو خوشحالم.', pronunciationFa: 'نایس تو میت یو' },
      { en: 'Good morning.', fa: 'صبح بخیر.', pronunciationFa: 'گود مورنینگ' },
      { en: 'Goodbye! See you.', fa: 'خداحافظ! می‌بینمت.', pronunciationFa: 'گودبای! سی یو' }
    ],
    vocabulary: [
      { word: 'hello', meaning: 'سلام', example: 'Hello, Sara!', examplePronunciationFa: 'هِلو، سارا!' },
      { word: 'hi', meaning: 'سلام دوستانه', example: 'Hi, Ali!', examplePronunciationFa: 'های، علی!' },
      { word: 'good morning', meaning: 'صبح بخیر', example: 'Good morning, teacher.', examplePronunciationFa: 'گود مورنینگ، تیچِر' },
      { word: 'good evening', meaning: 'عصر بخیر', example: 'Good evening, everyone.', examplePronunciationFa: 'گود ایونینگ، اِوری‌وان' },
      { word: 'thanks', meaning: 'ممنون', example: 'Thanks for your help.', examplePronunciationFa: 'ثَنکس فور یور هِلپ' },
      { word: 'goodbye', meaning: 'خداحافظ', example: 'Goodbye, my friend.', examplePronunciationFa: 'گودبای، مای فرِند' }
    ],
    exercises: [
      { id: 'pre-a1-gr-01', type: 'choice', prompt: 'What does “How are you?” mean?', instructionFa: 'معنی این سؤال چیست؟', options: [{ value: 'What is your name?', label: 'اسمت چیست؟' }, { value: 'How do you feel?', label: 'حالت چطوره؟' }, { value: 'Where do you live?', label: 'کجا زندگی می‌کنی؟' }], acceptedAnswers: ['How do you feel?'], explanation: 'How are you? asks about a person’s condition or feeling.' },
      { id: 'pre-a1-gr-02', type: 'choice', prompt: 'Which greeting is used in the morning?', instructionFa: 'کدام عبارت برای صبح استفاده می‌شود؟', options: [{ value: 'Good night', label: 'Good night' }, { value: 'Good morning', label: 'Good morning' }, { value: 'Good evening', label: 'Good evening' }], acceptedAnswers: ['Good morning'], explanation: 'Say Good morning when you meet someone in the morning.' },
      { id: 'pre-a1-gr-03', type: 'fill', prompt: 'A: How are you? B: I am ____, thank you.', instructionFa: 'جمله را با یک پاسخ مناسب کامل کن.', acceptedAnswers: ['fine', 'good'], explanation: 'I am fine, thank you. and I am good, thank you. are both natural short answers.' }
    ]
  },
  {
    id: 'pre-a1-introductions', level: 'PRE-A1', order: 3, title: 'Introduce yourself',
    titleFa: 'خودت را معرفی کن', description: 'Say your name, age, country, city, and what you do.', descriptionFa: 'نام، سن، کشور، شهر و شغل یا وضعیت تحصیلی خود را بیان کن.',
    duration: 8, pattern: 'My name is… / I am… / I live in…', patternFa: 'اسم من… است / من… هستم / من در… زندگی می‌کنم',
    explanation: 'Use My name is to say your name. Use I am … years old to say your age. Use I am from to say your country and I live in to say your city.', explanationFa: 'برای گفتن نام از My name is استفاده کن. برای سن بگو I am … years old. برای کشور از I am from و برای شهر محل زندگی از I live in استفاده کن.',
    examples: [
      { en: 'My name is Sara.', fa: 'اسم من سارا است.', pronunciationFa: 'مای نِیم ایز سارا' },
      { en: 'I am 20 years old.', fa: 'من ۲۰ ساله هستم.', pronunciationFa: 'آی اَم توئنتی ییرز اُلد' },
      { en: 'I am from Iran.', fa: 'من اهل ایران هستم.', pronunciationFa: 'آی اَم فرام ایران' },
      { en: 'I live in Tehran.', fa: 'من در تهران زندگی می‌کنم.', pronunciationFa: 'آی لیو این تهران' },
      { en: 'I am a student.', fa: 'من دانشجو هستم.', pronunciationFa: 'آی اَم اَ اِستیودِنت' }
    ],
    vocabulary: [
      { word: 'name', meaning: 'نام', example: 'My name is Ali.', examplePronunciationFa: 'مای نِیم ایز علی' },
      { word: 'age', meaning: 'سن', example: 'What is your age?', examplePronunciationFa: 'وات ایز یور اِیج؟' },
      { word: 'country', meaning: 'کشور', example: 'Iran is my country.', examplePronunciationFa: 'ایران ایز مای کانتری' },
      { word: 'city', meaning: 'شهر', example: 'I live in a big city.', examplePronunciationFa: 'آی لیو این اَ بیگ سیتی' },
      { word: 'student', meaning: 'دانش‌آموز / دانشجو', example: 'I am a student.', examplePronunciationFa: 'آی اَم اَ اِستیودِنت' },
      { word: 'live', meaning: 'زندگی کردن', example: 'I live in Tehran.', examplePronunciationFa: 'آی لیو این تهران' }
    ],
    exercises: [
      { id: 'pre-a1-in-01', type: 'word_order', prompt: 'Put the words in the correct order.', instructionFa: 'کلمات را به ترتیب درست بچین.', words: ['name', 'My', 'is', 'Sara.'], acceptedAnswers: ['My name is Sara.'], explanation: 'Start with My name, then is, and finish with the name.' },
      { id: 'pre-a1-in-02', type: 'fill', prompt: 'I am ___ years old. (20)', instructionFa: 'سن را به انگلیسی یا عدد بنویس.', acceptedAnswers: ['20', 'twenty'], explanation: 'You can say I am 20 years old. or I am twenty years old.' },
      { id: 'pre-a1-in-03', type: 'choice', prompt: 'Which question asks about your country?', instructionFa: 'کدام سؤال درباره کشور یا ملیت تو می‌پرسد؟', options: [{ value: 'Where are you from?', label: 'Where are you from?' }, { value: 'How old are you?', label: 'How old are you?' }, { value: 'What is your name?', label: 'What is your name?' }], acceptedAnswers: ['Where are you from?'], explanation: 'Where are you from? asks about your country or place of origin.' }
    ]
  },
  {
    id: 'pre-a1-pronouns-to-be', level: 'PRE-A1', order: 4, title: 'Use pronouns and am, is, are',
    titleFa: 'ضمیرها و am، is، are را یاد بگیر', description: 'Build simple positive, negative, and question sentences.', descriptionFa: 'جمله‌های ساده مثبت، منفی و سؤالی بساز.',
    duration: 9, pattern: 'Subject + am / is / are', patternFa: 'فاعل + am / is / are',
    explanation: 'Use am with I. Use is with he, she and it. Use are with you, we and they. To make a negative sentence, add not after am, is or are. To ask a question, move am, is or are to the beginning.', explanationFa: 'با I از am استفاده کن. با he، she و it از is و با you، we و they از are استفاده می‌شود. برای منفی کردن، not را بعد از فعل بیاور. برای ساخت سؤال، am یا is یا are را به ابتدای جمله منتقل کن.',
    examples: [
      { en: 'I am a student.', fa: 'من دانشجو هستم.', pronunciationFa: 'آی اَم اَ اِستیودِنت' },
      { en: 'You are kind.', fa: 'تو مهربان هستی.', pronunciationFa: 'یو آر کایند' },
      { en: 'He is a teacher.', fa: 'او معلم است.', pronunciationFa: 'هی ایز اَ تیچِر' },
      { en: 'She is happy.', fa: 'او خوشحال است.', pronunciationFa: 'شی ایز هَپی' },
      { en: 'We are friends.', fa: 'ما دوست هستیم.', pronunciationFa: 'وی آر فرِندز' },
      { en: 'They are students.', fa: 'آن‌ها دانشجو هستند.', pronunciationFa: 'ذِی آر اِستیودِنتس' }
    ],
    vocabulary: [
      { word: 'I', meaning: 'من', example: 'I am ready.', examplePronunciationFa: 'آی اَم رِدی' },
      { word: 'you', meaning: 'تو / شما', example: 'You are welcome.', examplePronunciationFa: 'یو آر وِلکِم' },
      { word: 'he', meaning: 'او (مرد)', example: 'He is my friend.', examplePronunciationFa: 'هی ایز مای فرِند' },
      { word: 'she', meaning: 'او (زن)', example: 'She is my sister.', examplePronunciationFa: 'شی ایز مای سیستِر' },
      { word: 'we', meaning: 'ما', example: 'We are here.', examplePronunciationFa: 'وی آر هیر' },
      { word: 'they', meaning: 'آن‌ها', example: 'They are here.', examplePronunciationFa: 'ذِی آر هیر' },
      { word: 'it', meaning: 'آن / این برای چیز یا حیوان', example: 'It is small.', examplePronunciationFa: 'ایت ایز اِسمال' }
    ],
    exercises: [
      { id: 'pre-a1-be-01', type: 'fill', prompt: 'I ___ a student. (am)', instructionFa: 'فعل درست را در جای خالی بنویس.', acceptedAnswers: ['am'], explanation: 'Use am with I.' },
      { id: 'pre-a1-be-02', type: 'choice', prompt: 'Choose the correct sentence.', instructionFa: 'جمله درست را انتخاب کن.', options: [{ value: 'She am happy.', label: 'She am happy.' }, { value: 'She is happy.', label: 'She is happy.' }, { value: 'She are happy.', label: 'She are happy.' }], acceptedAnswers: ['She is happy.'], explanation: 'Use is with she.' },
      { id: 'pre-a1-be-03', type: 'word_order', prompt: 'Make a question.', instructionFa: 'کلمات را به شکل یک سؤال درست مرتب کن.', words: ['you?', 'Are', 'a', 'student'], acceptedAnswers: ['Are you a student?'], explanation: 'Move Are to the beginning: Are you a student?' }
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
