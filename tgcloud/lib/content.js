// Canonical server-side lesson catalogue. Answer keys are never returned by getLessons.
import { getLessonStageAvailability } from './lessonFlow.js';
import { getLessonStageData } from './assessment.js';
import { EXPANDED_LESSONS, INTERMEDIATE_LESSONS } from './expandedCurriculum.js';
export const LEVELS = ['PRE-A1', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
export const LESSONS = [
  {
    id: 'a1-sentence-basics', level: 'A1', order: 1,
    title: 'Build your first sentence', titleFa: 'اولین جمله انگلیسی‌ات را بساز',
    description: 'Build clear action sentences by placing the subject, verb and object in the correct order.',
    descriptionFa: 'یاد می‌گیری چه کسی کاری را انجام می‌دهد، فعل کجا می‌آید و مفعول چگونه جمله را کامل می‌کند.',
    outcome: 'I can write a simple sentence with a subject, a base verb and an object.',
    outcomeFa: 'می‌توانم با فاعل، فعل ساده و مفعول یک جمله کوتاه و درست بسازم.',
    duration: 8, pattern: 'Subject + Verb + Object',
    patternFa: 'فاعل + فعل + مفعول',
    explanation: 'A basic English action sentence usually follows Subject + Verb + Object. The subject tells us who does the action. The verb tells us the action. The object tells us what receives the action. In this lesson use I, you, we or they with the base form of the verb. Do not add -s yet; that comes in the next lesson.',
    explanationFa: 'بیشتر جمله‌های ساده انگلیسی این ترتیب را دارند: فاعل + فعل + مفعول. فاعل می‌گوید چه کسی کار را انجام می‌دهد؛ فعل خودِ کار را نشان می‌دهد؛ و مفعول می‌گوید آن کار روی چه چیزی انجام می‌شود. فعلاً از I، you، we و they استفاده کن و فعل را به شکل ساده بنویس. هنوز به فعل s اضافه نکن؛ آن را در درس بعدی یاد می‌گیری.',
    examples: [
      { en: 'I drink water.', fa: 'من آب می‌نوشم.', pronunciationFa: 'آی درینک واتِر' },
      { en: 'You read a book.', fa: 'تو یک کتاب می‌خوانی.', pronunciationFa: 'یو رید اَ بوک' },
      { en: 'We play football.', fa: 'ما فوتبال بازی می‌کنیم.', pronunciationFa: 'وی پِلِی فوتبال' },
      { en: 'They eat rice.', fa: 'آن‌ها برنج می‌خورند.', pronunciationFa: 'ذِی ایت رایس' },
      { en: 'I like music.', fa: 'من موسیقی را دوست دارم.', pronunciationFa: 'آی لایک میوزیک' },
      { en: 'We study English.', fa: 'ما انگلیسی می‌خوانیم.', pronunciationFa: 'وی اِستادی اینگلیش' }
    ],
    vocabulary: [
      { word: 'drink', meaning: 'نوشیدن', example: 'I drink water.', examplePronunciationFa: 'آی درینک واتِر' },
      { word: 'read', meaning: 'خواندن', example: 'You read a book.', examplePronunciationFa: 'یو رید اَ بوک' },
      { word: 'play', meaning: 'بازی کردن', example: 'We play football.', examplePronunciationFa: 'وی پِلِی فوتبال' },
      { word: 'eat', meaning: 'خوردن', example: 'They eat rice.', examplePronunciationFa: 'ذِی ایت رایس' },
      { word: 'water', meaning: 'آب', example: 'I drink water.', examplePronunciationFa: 'آی درینک واتِر' },
      { word: 'music', meaning: 'موسیقی', example: 'I like music.', examplePronunciationFa: 'آی لایک میوزیک' }
    ],
    exercises: [
      { id: 'a1-sb-01', type: 'word_order', prompt: 'Put the words in the correct order.', instructionFa: 'کلمات را مرتب کن.', words: ['water', 'I', 'drink'], acceptedAnswers: ['I drink water.'], explanation: 'Start with the subject I, then the verb drink, then the object water.' },
      { id: 'a1-sb-02', type: 'translate', prompt: 'Translate: «ما فوتبال بازی می‌کنیم.»', instructionFa: 'جمله را به انگلیسی ترجمه کن.', acceptedAnswers: ['We play football.'], explanation: 'We is the subject, play is the verb and football is the object.' },
      { id: 'a1-sb-03', type: 'choice', prompt: 'Choose the correct sentence.', instructionFa: 'جمله درست را انتخاب کن.', options: [{ value: 'Books read I.', label: 'Books read I.' }, { value: 'I read books.', label: 'I read books.' }, { value: 'Read I books.', label: 'Read I books.' }], acceptedAnswers: ['I read books.'], explanation: 'English normally places the subject before the verb.' },
      { id: 'a1-sb-04', type: 'fill', prompt: 'They ___ rice. (eat)', instructionFa: 'جای خالی را کامل کن.', acceptedAnswers: ['eat'], explanation: 'Use the base verb eat with they.' },
      { id: 'a1-sb-05', type: 'translate', prompt: 'Translate: «من موسیقی را دوست دارم.»', instructionFa: 'به انگلیسی ترجمه کن.', acceptedAnswers: ['I like music.'], explanation: 'I + like + music follows the basic pattern.' }
    ]
  },
  {
    id: 'a1-present-simple', level: 'A1', order: 2,
    title: 'Talk about daily life', titleFa: 'درباره زندگی روزمره صحبت کن',
    description: 'Describe routines and repeated actions with the present simple.',
    descriptionFa: 'درباره کارهای هرروزه و عادت‌ها صحبت کن و تفاوت شکل فعل با he، she و it را یاد بگیر.',
    outcome: 'I can describe a daily routine and use -s or -es with he, she and it.',
    outcomeFa: 'می‌توانم یک عادت روزانه را بیان کنم و با he، she و it شکل درست فعل را به کار ببرم.',
    duration: 9, pattern: 'I/You/We/They + base verb; He/She/It + verb-s',
    patternFa: 'I/You/We/They + فعل ساده؛ He/She/It + فعل با s یا es',
    explanation: 'Use the present simple for habits, routines and facts. With I, you, we and they, use the base verb: I work. With he, she and it, usually add -s: she works. Add -es to verbs ending in -sh, -ch, -ss, -x or -o (watches, goes). For consonant + y, change y to -ies (studies).',
    explanationFa: 'از حال ساده برای عادت‌ها، برنامه‌های همیشگی و واقعیت‌ها استفاده می‌کنیم. با I، you، we و they فعل ساده می‌آید: I work. با he، she و it معمولاً به فعل s اضافه می‌شود: She works. به فعل‌هایی که به sh، ch، ss، x یا o ختم می‌شوند معمولاً es اضافه کن؛ مانند watches و goes. اگر پیش از y یک حرف بی‌صدا باشد، y به ies تبدیل می‌شود؛ مانند studies.',
    examples: [
      { en: 'I study every day.', fa: 'من هر روز درس می‌خوانم.', pronunciationFa: 'آی اِستادی اِوری دِی' },
      { en: 'You work at home.', fa: 'تو در خانه کار می‌کنی.', pronunciationFa: 'یو وِرک اَت هوم' },
      { en: 'We drink tea.', fa: 'ما چای می‌نوشیم.', pronunciationFa: 'وی درینک تی' },
      { en: 'She reads books.', fa: 'او کتاب می‌خواند.', pronunciationFa: 'شی ریدز بوکس' },
      { en: 'He watches TV.', fa: 'او تلویزیون تماشا می‌کند.', pronunciationFa: 'هی واچِز تی‌وی' },
      { en: 'My brother studies English.', fa: 'برادرم انگلیسی می‌خواند.', pronunciationFa: 'مای براذِر اِستادیز اینگلیش' }
    ],
    vocabulary: [
      { word: 'every day', meaning: 'هر روز', example: 'I study every day.', examplePronunciationFa: 'آی اِستادی اِوری دِی' },
      { word: 'work', meaning: 'کار کردن', example: 'You work at home.', examplePronunciationFa: 'یو وِرک اَت هوم' },
      { word: 'read', meaning: 'خواندن', example: 'She reads books.', examplePronunciationFa: 'شی ریدز بوکس' },
      { word: 'watch', meaning: 'تماشا کردن', example: 'He watches TV.', examplePronunciationFa: 'هی واچِز تی‌وی' },
      { word: 'study', meaning: 'درس خواندن', example: 'My brother studies English.', examplePronunciationFa: 'مای براذِر اِستادیز اینگلیش' },
      { word: 'usually', meaning: 'معمولاً', example: 'I usually drink tea.', examplePronunciationFa: 'آی یوژوئِلی درینک تی' }
    ],
    exercises: [
      { id: 'a1-ps-01', type: 'fill', prompt: 'She ___ English every day. (study)', instructionFa: 'جای خالی را کامل کن.', acceptedAnswers: ['studies'], explanation: 'Study changes to studies after she.' },
      { id: 'a1-ps-02', type: 'choice', prompt: 'Choose the correct sentence.', instructionFa: 'جمله درست را انتخاب کن.', options: [{ value: 'He work here.', label: 'He work here.' }, { value: 'He works here.', label: 'He works here.' }], acceptedAnswers: ['He works here.'], explanation: 'Add -s to most verbs with he, she and it.' },
      { id: 'a1-ps-03', type: 'word_order', prompt: 'Put the words in order.', instructionFa: 'کلمات را مرتب کن.', words: ['TV.', 'watches', 'He'], acceptedAnswers: ['He watches TV.'], explanation: 'He is followed by watches and then TV.' },
      { id: 'a1-ps-04', type: 'fill', prompt: 'They ___ tea every morning. (drink)', instructionFa: 'فعل مناسب را بنویس.', acceptedAnswers: ['drink'], explanation: 'They takes the base form drink.' },
      { id: 'a1-ps-05', type: 'translate', prompt: 'Translate: «او هر روز کتاب می‌خواند.»', instructionFa: 'به انگلیسی ترجمه کن.', acceptedAnswers: ['She reads every day.', 'He reads every day.'], explanation: 'Use reads with he or she.' }
    ]
  },
  {
    id: 'a1-negatives-questions', level: 'A1', order: 3,
    title: 'Make questions and negatives', titleFa: 'سؤال و جمله منفی بساز',
    description: 'Ask yes/no questions and make negative statements with do and does.',
    descriptionFa: 'یاد می‌گیری با do و does سؤال بپرسی و جمله منفی بسازی؛ بعد از does فعل ساده می‌آید.',
    outcome: 'I can ask a simple present question and make a negative sentence with do or does.',
    outcomeFa: 'می‌توانم با do یا does یک سؤال ساده و یک جمله منفی درست بسازم.',
    duration: 9, pattern: 'Do/Does + subject + base verb? · subject + do/does not + base verb',
    patternFa: 'Do/Does + فاعل + فعل ساده؟ · فاعل + do/does not + فعل ساده',
    explanation: 'Use do with I, you, we and they. Use does with he, she and it. Put do or does before the subject in a yes/no question. In a negative sentence, use do not or does not after the subject. The main verb stays in its base form after does: Does she work? She does not work. Never write “does works”.',
    explanationFa: 'با I، you، we و they از do و با he، she و it از does استفاده کن. در سؤال بله/خیر، do یا does پیش از فاعل می‌آید. در جمله منفی، do not یا does not بعد از فاعل قرار می‌گیرد. بعد از does فعل اصلی همیشه ساده است: Does she work? و She does not work. شکل «does works» نادرست است.',
    examples: [
      { en: 'Do you like music?', fa: 'آیا موسیقی را دوست داری؟', pronunciationFa: 'دو یو لایک میوزیک؟' },
      { en: 'Does she work here?', fa: 'آیا او اینجا کار می‌کند؟', pronunciationFa: 'داز شی وِرک هیر؟' },
      { en: 'I do not drink coffee.', fa: 'من قهوه نمی‌نوشم.', pronunciationFa: 'آی دو نات درینک کافی' },
      { en: 'He does not play football.', fa: 'او فوتبال بازی نمی‌کند.', pronunciationFa: 'هی داز نات پِلِی فوتبال' },
      { en: 'Do they study English?', fa: 'آیا آن‌ها انگلیسی می‌خوانند؟', pronunciationFa: 'دو ذِی اِستادی اینگلیش؟' },
      { en: 'She does not watch TV.', fa: 'او تلویزیون تماشا نمی‌کند.', pronunciationFa: 'شی داز نات واچ تی‌وی' }
    ],
    vocabulary: [
      { word: 'question', meaning: 'پرسش / سؤال', example: 'Do you have a question?', examplePronunciationFa: 'دو یو هَو اَ کوئسچِن؟' },
      { word: 'like', meaning: 'دوست داشتن', example: 'Do you like music?', examplePronunciationFa: 'دو یو لایک میوزیک؟' },
      { word: 'coffee', meaning: 'قهوه', example: 'I do not drink coffee.', examplePronunciationFa: 'آی دو نات درینک کافی' },
      { word: 'work', meaning: 'کار کردن', example: 'Does she work here?', examplePronunciationFa: 'داز شی وِرک هیر؟' },
      { word: 'play', meaning: 'بازی کردن', example: 'He does not play football.', examplePronunciationFa: 'هی داز نات پِلِی فوتبال' },
      { word: 'study', meaning: 'درس خواندن', example: 'Do they study English?', examplePronunciationFa: 'دو ذِی اِستادی اینگلیش؟' }
    ],
    exercises: [
      { id: 'a1-nq-01', type: 'word_order', prompt: 'Make a negative sentence.', instructionFa: 'جمله منفی بساز.', words: ['coffee', 'I', 'do not', 'drink'], acceptedAnswers: ['I do not drink coffee.', "I don't drink coffee."], explanation: 'Put do not after I and before the main verb.' },
      { id: 'a1-nq-02', type: 'fill', prompt: '___ she work here? (Do / Does)', instructionFa: 'واژه درست را بنویس.', acceptedAnswers: ['Does'], explanation: 'Use does with she.' },
      { id: 'a1-nq-03', type: 'choice', prompt: 'Choose the correct question.', instructionFa: 'سؤال درست را انتخاب کن.', options: [{ value: 'Does she works here?', label: 'Does she works here?' }, { value: 'Does she work here?', label: 'Does she work here?' }], acceptedAnswers: ['Does she work here?'], explanation: 'After does, use the base verb work.' },
      { id: 'a1-nq-04', type: 'fill', prompt: 'He ___ not play football. (do / does)', instructionFa: 'جای خالی را کامل کن.', acceptedAnswers: ['does'], explanation: 'Use does not with he.' },
      { id: 'a1-nq-05', type: 'translate', prompt: 'Translate: «آیا تو انگلیسی دوست داری؟»', instructionFa: 'به انگلیسی ترجمه کن.', acceptedAnswers: ['Do you like English?'], explanation: 'Start the question with Do + you + base verb.' }
    ]
  },  {
    id: 'pre-a1-alphabet-sounds', level: 'PRE-A1', order: 1, title: 'Learn the English alphabet',
    titleFa: 'الفبای انگلیسی: شکل، نام و صدای حروف',
    description: 'Recognise all 26 uppercase and lowercase letters, learn their names, identify the five vowel letters, and hear a clear example sound for each letter.',
    descriptionFa: 'شکل بزرگ و کوچک هر ۲۶ حرف را بشناس، نام هر حرف را بشنو، پنج حرف صدادار را جدا کن و صدای نمونه هر حرف را در یک کلمه تصویری یاد بگیر.',
    duration: 20, pattern: '26 letters · 5 vowels · 21 consonants',
    patternFa: '۲۶ حرف انگلیسی = ۵ حرف صدادار + ۲۱ حرف بی‌صدا',
    explanation: 'The English alphabet has 26 letters. Five letters are called vowels: A, E, I, O and U. The other 21 letters are consonants. A letter has a name, but its sound can change inside different words. First learn the letter names; then listen to the example words. Do not worry about mastering every English sound in this first lesson.',
    explanationFa: 'هدف این مرحله: بتوانی ۲۶ حرف بزرگ و کوچک را تشخیص بدهی، نام حروف را بشنوی و تکرار کنی، پنج حرف صدادار A، E، I، O، U را پیدا کنی و صدای آغازین یا نمونه هر حرف را در یک کلمه بشناسی. هر حرف یک نام دارد؛ اما صدای آن در کلمه ممکن است تغییر کند. این درس فقط شروع آشنایی با صداهاست و همه الگوهای آوایی انگلیسی در درس‌های بعدی آموزش داده می‌شوند.',
    examples: [
      { en: 'A, B, C, D, E', fa: 'اِی، بی، سی، دی، ای', pronunciationFa: 'اِی · بی · سی · دی · ای' },
      { en: 'F, G, H, I, J', fa: 'اِف، جی، اِیچ، آی، جِی', pronunciationFa: 'اِف · جی · اِیچ · آی · جِی' },
      { en: 'K, L, M, N, O', fa: 'کِی، اِل، اِم، اِن، اُو', pronunciationFa: 'کِی · اِل · اِم · اِن · اُو' },
      { en: 'P, Q, R, S, T', fa: 'پی، کیو، آر، اِس، تی', pronunciationFa: 'پی · کیو · آر · اِس · تی' },
      { en: 'U, V, W, X, Y, Z', fa: 'یو، وی، دابِل‌یو، اِکس، وای، زِد', pronunciationFa: 'یو · وی · دابِل‌یو · اِکس · وای · زِد' },
      { en: 'A, E, I, O, U are vowels.', fa: 'حروف A، E، I، O و U صدادار هستند.', pronunciationFa: 'اِی، ای، آی، اُو، یو آر واوِلز' },
      { en: 'B, C, D are consonants.', fa: 'حروف B، C و D بی‌صدا هستند.', pronunciationFa: 'بی، سی، دی آر کانسِنِنتس' },
      { en: 'A is for apple.', fa: 'A حرف آغازین واژه apple به معنی سیب است.', pronunciationFa: 'اِی ایز فور اَپِل' },
      { en: 'B is for book.', fa: 'B حرف آغازین واژه book به معنی کتاب است.', pronunciationFa: 'بی ایز فور بوک' },
      { en: 'C is for cat.', fa: 'C حرف آغازین واژه cat به معنی گربه است.', pronunciationFa: 'سی ایز فور کَت' }
    ],
    vocabulary: [
      { word: 'apple', meaning: 'سیب', example: 'A is for apple.', examplePronunciationFa: 'اِی ایز فور اَپِل' },
      { word: 'book', meaning: 'کتاب', example: 'B is for book.', examplePronunciationFa: 'بی ایز فور بوک' },
      { word: 'cat', meaning: 'گربه', example: 'C is for cat.', examplePronunciationFa: 'سی ایز فور کَت' },
      { word: 'dog', meaning: 'سگ', example: 'D is for dog.', examplePronunciationFa: 'دی ایز فور داگ' },
      { word: 'egg', meaning: 'تخم‌مرغ', example: 'E is for egg.', examplePronunciationFa: 'ای ایز فور اِگ' }
    ],
    exercises: [
      { id: 'pre-a1-al-01', type: 'choice', prompt: 'Which letter comes after B?', instructionFa: 'کدام حرف در الفبای انگلیسی بعد از B می‌آید؟', options: [{ value: 'A', label: 'A' }, { value: 'C', label: 'C' }, { value: 'D', label: 'D' }], acceptedAnswers: ['C'], explanation: 'The alphabet order is A, B, C, D.' },
      { id: 'pre-a1-al-02', type: 'fill', prompt: 'Spell CAT: C - A - ___.', instructionFa: 'کلمه CAT را حرف‌به‌حرف بخوان. حرف آخر چیست؟', acceptedAnswers: ['T'], explanation: 'CAT is spelled C - A - T.' },
      { id: 'pre-a1-al-03', type: 'word_order', prompt: 'Put the words in the correct order.', instructionFa: 'کلمه‌ها را مرتب کن تا جمله درست ساخته شود.', words: ['apple.', 'is', 'A', 'for'], acceptedAnswers: ['A is for apple.'], explanation: 'A is for apple connects the letter A with the word apple.' },
      { id: 'pre-a1-al-04', type: 'choice', prompt: 'Which group contains only vowels?', instructionFa: 'کدام گروه فقط از حروف صدادار تشکیل شده است؟', options: [{ value: 'A, E, I, O, U', label: 'A, E, I, O, U' }, { value: 'B, C, D, F, G', label: 'B, C, D, F, G' }, { value: 'A, B, C, D, E', label: 'A, B, C, D, E' }], acceptedAnswers: ['A, E, I, O, U'], explanation: 'The five vowel letters are A, E, I, O and U.' },
      { id: 'pre-a1-al-05', type: 'choice', prompt: 'What is the first letter of the word DOG?', instructionFa: 'اولین حرف کلمه DOG کدام است؟', options: [{ value: 'B', label: 'B' }, { value: 'D', label: 'D' }, { value: 'G', label: 'G' }], acceptedAnswers: ['D'], explanation: 'DOG starts with the letter D.' }
    ]
  },
  {
    id: 'pre-a1-letter-sounds', level: 'PRE-A1', order: 2,
    title: 'Connect letters to sounds',
    titleFa: 'حروف را به صداها وصل کن',
    description: 'Hear common consonant sounds and blend short-vowel CVC words.',
    descriptionFa: 'صدای چند حرف پرکاربرد را بشنو و صداها را به هم وصل کن تا کلمات کوتاه بخوانی.',
    duration: 12, pattern: 'Sound → blend → word',
    patternFa: 'صدا → ترکیب صداها → کلمه',
    explanation: 'A letter name and a letter sound are not always the same. For example, the name of M is “em”, but its common sound in map is /m/. Blend the sounds from left to right: /m/ + /æ/ + /p/ makes map. In this lesson, practise a few common consonants and the short vowel sounds. English spelling has exceptions, so these are starter patterns, not rules for every word.',
    explanationFa: 'نام حرف با صدای آن فرق دارد. مثلاً نام حرف M «اِم» است، اما صدای آن در کلمه map برابر /m/ است. صداها را از چپ به راست به هم وصل کن: /m/ + /æ/ + /p/ می‌شود map. در این درس چند صدای پرکاربرد و واکه‌های کوتاه را تمرین می‌کنی. املای انگلیسی استثنا دارد؛ پس این‌ها الگوهای آغازین هستند، نه قانون همه کلمات.',
    examples: [
      { en: 'M says /m/ as in map.', fa: 'حرف M در کلمه map صدای /m/ می‌دهد.', pronunciationFa: 'اِم سِز مَپ' },
      { en: 'S says /s/ as in sun.', fa: 'حرف S در کلمه sun صدای /s/ می‌دهد.', pronunciationFa: 'اِس سِز سان' },
      { en: 'A says /æ/ as in map.', fa: 'حرف A در map صدای کوتاه /æ/ می‌دهد.', pronunciationFa: 'اِی سِز اَ در مَپ' },
      { en: 'Blend: /m/ + /æ/ + /p/ = map.', fa: 'صداها را وصل کن: م + اَ + پ = map (نقشه).', pronunciationFa: 'مَپ' },
      { en: 'Blend: /s/ + /ɪ/ + /t/ = sit.', fa: 'صداها را وصل کن: س + اِ کوتاه + ت = sit (نشستن).', pronunciationFa: 'سیت' },
      { en: 'Blend: /p/ + /ɛ/ + /n/ = pen.', fa: 'صداها را وصل کن: پ + اِ کوتاه + ن = pen (قلم).', pronunciationFa: 'پِن' }
    ],
    vocabulary: [
      { word: 'map', meaning: 'نقشه', example: 'This is a map.', examplePronunciationFa: 'ذیس ایز اَ مَپ' },
      { word: 'sit', meaning: 'نشستن', example: 'Sit here.', examplePronunciationFa: 'سیت هیر' },
      { word: 'pen', meaning: 'قلم', example: 'I have a pen.', examplePronunciationFa: 'آی هَو اَ پِن' },
      { word: 'sun', meaning: 'خورشید', example: 'The sun is hot.', examplePronunciationFa: 'ذِ سان ایز هات' },
      { word: 'hot', meaning: 'گرم', example: 'It is hot.', examplePronunciationFa: 'ایت ایز هات' }
    ],
    exercises: [
      { id: 'pre-a1-ph-01', type: 'choice', prompt: 'What is the common sound of M in map?', instructionFa: 'حرف M در کلمه map چه صدایی دارد؟', options: [{ value: '/m/', label: '/m/' }, { value: '/s/', label: '/s/' }, { value: '/t/', label: '/t/' }], acceptedAnswers: ['/m/'], explanation: 'The letter name is “em”; its sound in map is /m/.' },
      { id: 'pre-a1-ph-02', type: 'choice', prompt: 'Which word begins with /s/?', instructionFa: 'کدام کلمه با صدای /s/ آغاز می‌شود؟', options: [{ value: 'sun', label: 'sun' }, { value: 'map', label: 'map' }, { value: 'pen', label: 'pen' }], acceptedAnswers: ['sun'], explanation: 'Sun begins with the /s/ sound.' },
      { id: 'pre-a1-ph-03', type: 'choice', prompt: 'Which short vowel sound do you hear in sit?', instructionFa: 'در کلمه sit کدام واکه کوتاه را می‌شنوی؟', options: [{ value: '/æ/', label: '/æ/' }, { value: '/ɪ/', label: '/ɪ/' }, { value: '/ʌ/', label: '/ʌ/' }], acceptedAnswers: ['/ɪ/'], explanation: 'The middle vowel in sit is the short /ɪ/ sound.' },
      { id: 'pre-a1-ph-04', type: 'fill', prompt: 'Blend /p/ + /ɛ/ + /n/. Type the word.', instructionFa: 'صداها را ترکیب کن و کلمه را بنویس.', acceptedAnswers: ['pen'], explanation: '/p/ + /ɛ/ + /n/ makes pen.' },
      { id: 'pre-a1-ph-05', type: 'choice', prompt: 'Which word has the same middle vowel sound as map?', instructionFa: 'کدام کلمه واکه میانی مشابه map دارد؟', options: [{ value: 'sit', label: 'sit' }, { value: 'cat', label: 'cat' }, { value: 'pen', label: 'pen' }], acceptedAnswers: ['cat'], explanation: 'Map and cat both use the short /æ/ vowel sound.' }
    ]
  },
  {
    id: 'pre-a1-greetings', level: 'PRE-A1', order: 3, level: 'PRE-A1', order: 2, title: 'Say hello and goodbye',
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
    id: 'pre-a1-introductions', level: 'PRE-A1', order: 4, title: 'Introduce yourself',
    titleFa: 'خودت را معرفی کن', description: 'Say your name, age, country, city, and what you do.', descriptionFa: 'نام، سن، کشور، شهر و شغل یا وضعیت تحصیلی خود را بیان کن.',
    duration: 8, pattern: 'My name is… / I am… / I live in…', patternFa: 'اسم من… است / من… هستم / من در… زندگی می‌کنم',
    explanation: 'Learn these useful self-introduction phrases as complete expressions: My name is…, I am … years old, I am from…, and I live in…. Use them to share basic information. The next lesson explains subject pronouns and the am/is/are grammar behind some of these phrases.', explanationFa: 'این عبارت‌های کاربردی معرفی خود را به شکل یک الگوی کامل یاد بگیر: My name is…، I am … years old، I am from… و I live in…. در این درس از آن‌ها برای معرفی اطلاعات ساده استفاده کن؛ درس بعدی ضمیرهای فاعلی و دستور am/is/are را جداگانه توضیح می‌دهد.',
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
    id: 'pre-a1-pronouns-to-be', level: 'PRE-A1', order: 5, title: 'Use pronouns and am, is, are',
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
  },
  {
    id: 'a1-objects-and-things', level: 'A1', order: 4, title: 'Talk about everyday objects',
    titleFa: 'درباره وسایل روزمره صحبت کن',
    description: 'Name countable objects, use a or an, form plurals, and point to near or distant things.',
    descriptionFa: 'نام وسایل روزمره را بگو، از a و an استفاده کن، جمع بساز و به اشیا اشاره کن.',
    duration: 9, pattern: 'a / an + singular noun · plural noun · this / that / these / those',
    patternFa: 'a / an + اسم مفرد · اسم جمع · this / that / these / those',
    explanation: 'Use a before a singular countable noun that begins with a consonant sound: a bag. Use an before a vowel sound: an apple. Add -s or -es to make many nouns plural. Use this and these for things near you; use that and those for things farther away. This/that go with singular nouns; these/those go with plural nouns.',
    explanationFa: 'پیش از اسم مفردِ قابل‌شمارش که با صدای صامت آغاز می‌شود a می‌آید: a bag. پیش از صدای واکه از an استفاده کن: an apple. برای جمع بستن بسیاری از اسم‌ها s یا es اضافه می‌شود. برای چیزهای نزدیک از this و these و برای چیزهای دورتر از that و those استفاده کن. this و that با اسم مفرد و these و those با اسم جمع می‌آیند.',
    examples: [
      { en: 'This is a bag.', fa: 'این یک کیف است.', pronunciationFa: 'ذیس ایز اَ بَگ' },
      { en: 'That is an apple.', fa: 'آن یک سیب است.', pronunciationFa: 'ذَت ایز اَن اَپِل' },
      { en: 'These are keys.', fa: 'این‌ها کلید هستند.', pronunciationFa: 'ذیز آر کیز' },
      { en: 'Those are big boxes.', fa: 'آن‌ها جعبه‌های بزرگی هستند.', pronunciationFa: 'ذوز آر بیگ باکسِز' },
      { en: 'I have two books.', fa: 'من دو کتاب دارم.', pronunciationFa: 'آی هَو تو بوکس' }
    ],
    vocabulary: [
      { word: 'bag', meaning: 'کیف', example: 'This is a bag.', examplePronunciationFa: 'ذیس ایز اَ بَگ' },
      { word: 'apple', meaning: 'سیب', example: 'I eat an apple.', examplePronunciationFa: 'آی ایت اَن اَپِل' },
      { word: 'key', meaning: 'کلید', example: 'These are keys.', examplePronunciationFa: 'ذیز آر کیز' },
      { word: 'box', meaning: 'جعبه', example: 'The boxes are small.', examplePronunciationFa: 'ذِ باکسِز آر اِسمال' },
      { word: 'chair', meaning: 'صندلی', example: 'That is a chair.', examplePronunciationFa: 'ذَت ایز اَ چِر' }
    ],
    exercises: [
      { id: 'a1-ot-01', type: 'fill', prompt: 'I eat ___ orange. (a / an)', instructionFa: 'حرف تعریف درست را بنویس.', acceptedAnswers: ['an'], explanation: 'Orange begins with a vowel sound, so use an.' },
      { id: 'a1-ot-02', type: 'fill', prompt: 'One box, two ___.', instructionFa: 'شکل جمع box را بنویس.', acceptedAnswers: ['boxes'], explanation: 'Add -es to box: boxes.' },
      { id: 'a1-ot-03', type: 'choice', prompt: 'The keys are here, near me. ___ are my keys.', instructionFa: 'برای چند چیز نزدیک از کدام واژه استفاده می‌کنیم؟', options: [{ value: 'Those', label: 'Those' }, { value: 'These', label: 'These' }, { value: 'That', label: 'That' }], acceptedAnswers: ['These'], explanation: 'Use these for plural things that are near you.' },
      { id: 'a1-ot-04', type: 'word_order', prompt: 'Make a correct sentence.', instructionFa: 'کلمات را به ترتیب درست بچین.', words: ['keys.', 'These', 'are'], acceptedAnswers: ['These are keys.'], explanation: 'Use These + are + plural noun.' },
      { id: 'a1-ot-05', type: 'translate', prompt: 'Translate: «این یک کیف است.»', instructionFa: 'جمله را به انگلیسی ترجمه کن.', acceptedAnswers: ['This is a bag.'], explanation: 'Use this for one thing near you: This is a bag.' }
    ]
  },
  {
    id: 'a1-family-and-possessives', level: 'A1', order: 5, title: 'Talk about family and possessions',
    titleFa: 'درباره خانواده و مالکیت صحبت کن',
    description: 'Name family members and show who owns something with possessive adjectives and ’s.',
    descriptionFa: 'اعضای خانواده را نام ببر و با صفت‌های ملکی و ’s نشان بده هر چیز متعلق به چه کسی است.',
    duration: 9, pattern: 'my / your / his / her + noun · name + ’s + noun',
    patternFa: 'my / your / his / her + اسم · نام + ’s + اسم',
    explanation: 'Use my for something that belongs to me, your for the person you speak to, his for a man or boy, and her for a woman or girl. Add ’s to a person’s name to show ownership: Sara’s phone. The possessive word comes before the noun.',
    explanationFa: 'برای چیزی که متعلق به خودت است از my، برای مخاطب از your، برای مرد یا پسر از his و برای زن یا دختر از her استفاده کن. برای نشان دادن مالکیت، به نام شخص ’s اضافه کن: Sara’s phone یعنی تلفن سارا. واژه ملکی پیش از اسم می‌آید.',
    examples: [
      { en: 'This is my mother.', fa: 'این مادر من است.', pronunciationFa: 'ذیس ایز مای مادِر' },
      { en: 'Your brother is kind.', fa: 'برادر تو مهربان است.', pronunciationFa: 'یور براذِر ایز کایند' },
      { en: 'His name is Amir.', fa: 'نام او امیر است.', pronunciationFa: 'هیز نِیم ایز اَمیر' },
      { en: 'Her sister is a student.', fa: 'خواهر او دانشجو است.', pronunciationFa: 'هِر سیستِر ایز اَ اِستیودِنت' },
      { en: 'This is Sara’s phone.', fa: 'این تلفن سارا است.', pronunciationFa: 'ذیس ایز ساراز فون' }
    ],
    vocabulary: [
      { word: 'mother', meaning: 'مادر', example: 'My mother is at home.', examplePronunciationFa: 'مای مادِر ایز اَت هوم' },
      { word: 'father', meaning: 'پدر', example: 'His father is a teacher.', examplePronunciationFa: 'هیز فاذِر ایز اَ تیچِر' },
      { word: 'brother', meaning: 'برادر', example: 'My brother is tall.', examplePronunciationFa: 'مای براذِر ایز تال' },
      { word: 'sister', meaning: 'خواهر', example: 'Her sister is happy.', examplePronunciationFa: 'هِر سیستِر ایز هَپی' },
      { word: 'phone', meaning: 'تلفن', example: 'This is my phone.', examplePronunciationFa: 'ذیس ایز مای فون' }
    ],
    exercises: [
      { id: 'a1-fp-01', type: 'fill', prompt: 'Ali has a car. It is ___ car. (his / her)', instructionFa: 'صفت ملکی مناسب را بنویس.', acceptedAnswers: ['his'], explanation: 'Use his for something that belongs to Ali.' },
      { id: 'a1-fp-02', type: 'choice', prompt: 'Mina has a sister. ___ sister is kind.', instructionFa: 'برای مینا کدام صفت ملکی درست است؟', options: [{ value: 'His', label: 'His' }, { value: 'Her', label: 'Her' }, { value: 'Your', label: 'Your' }], acceptedAnswers: ['Her'], explanation: 'Use her for a woman or girl.' },
      { id: 'a1-fp-03', type: 'word_order', prompt: 'Make a correct sentence.', instructionFa: 'کلمات را به ترتیب درست بچین.', words: ['mother.', 'my', 'This', 'is'], acceptedAnswers: ['This is my mother.'], explanation: 'Use This is + possessive adjective + family word.' },
      { id: 'a1-fp-04', type: 'fill', prompt: 'This is Sara___ bag. (show ownership)', instructionFa: 'برای نشان دادن مالکیت به نام Sara چه چیزی اضافه می‌کنی؟', acceptedAnswers: ["'s", '’s'], explanation: 'Add apostrophe-s to a singular name: Sara’s bag.' },
      { id: 'a1-fp-05', type: 'translate', prompt: 'Translate: «این تلفن من است.»', instructionFa: 'جمله را به انگلیسی ترجمه کن.', acceptedAnswers: ['This is my phone.'], explanation: 'Use my before the noun phone to show that it belongs to you.' }
    ]
  },
  {
    id: 'a1-home-and-places', level: 'A1', order: 6, title: 'Describe your home and where things are',
    titleFa: 'خانه و جای وسایل را توصیف کن',
    description: 'Say what exists in a room and describe where objects are.',
    descriptionFa: 'بگو در یک اتاق چه چیزهایی وجود دارد و جای وسایل را توصیف کن.',
    duration: 10, pattern: 'There is + singular · There are + plural · in / on / under / next to',
    patternFa: 'There is + مفرد · There are + جمع · in / on / under / next to',
    explanation: 'Use there is to say that one thing exists and there are for two or more things. Use in when something is inside, on when it touches the top surface, under when it is below, and next to when it is beside another thing.',
    explanationFa: 'برای گفتن اینکه یک چیز وجود دارد از there is و برای دو چیز یا بیشتر از there are استفاده کن. in یعنی داخل، on یعنی روی سطح، under یعنی زیر و next to یعنی کنار.',
    examples: [
      { en: 'There is a table in the room.', fa: 'یک میز در اتاق وجود دارد.', pronunciationFa: 'ذِر ایز اَ تِیبِل این ذِ روم' },
      { en: 'There are two chairs.', fa: 'دو صندلی وجود دارد.', pronunciationFa: 'ذِر آر تو چِرز' },
      { en: 'The phone is on the table.', fa: 'تلفن روی میز است.', pronunciationFa: 'ذِ فون ایز آن ذِ تِیبِل' },
      { en: 'The bag is under the chair.', fa: 'کیف زیر صندلی است.', pronunciationFa: 'ذِ بَگ ایز آندِر ذِ چِر' },
      { en: 'The lamp is next to the bed.', fa: 'چراغ کنار تخت است.', pronunciationFa: 'ذِ لَمپ ایز نِکست تو ذِ بِد' }
    ],
    vocabulary: [
      { word: 'room', meaning: 'اتاق', example: 'My room is small.', examplePronunciationFa: 'مای روم ایز اِسمال' },
      { word: 'table', meaning: 'میز', example: 'The book is on the table.', examplePronunciationFa: 'ذِ بوک ایز آن ذِ تِیبِل' },
      { word: 'chair', meaning: 'صندلی', example: 'The bag is under the chair.', examplePronunciationFa: 'ذِ بَگ ایز آندِر ذِ چِر' },
      { word: 'bed', meaning: 'تخت', example: 'The lamp is next to the bed.', examplePronunciationFa: 'ذِ لَمپ ایز نِکست تو ذِ بِد' },
      { word: 'kitchen', meaning: 'آشپزخانه', example: 'There is a table in the kitchen.', examplePronunciationFa: 'ذِر ایز اَ تِیبِل این ذِ کیچِن' }
    ],
    exercises: [
      { id: 'a1-hp-01', type: 'fill', prompt: 'There ___ a bed in my room. (is / are)', instructionFa: 'فعل درست را انتخاب کن.', acceptedAnswers: ['is'], explanation: 'Use there is with one thing: a bed.' },
      { id: 'a1-hp-02', type: 'fill', prompt: 'There ___ three chairs. (is / are)', instructionFa: 'فعل درست را بنویس.', acceptedAnswers: ['are'], explanation: 'Use there are with plural nouns: three chairs.' },
      { id: 'a1-hp-03', type: 'choice', prompt: 'The book is ___ the table. It touches the top surface.', instructionFa: 'کتاب روی سطح میز است؛ کدام حرف اضافه درست است؟', options: [{ value: 'under', label: 'under' }, { value: 'on', label: 'on' }, { value: 'in', label: 'in' }], acceptedAnswers: ['on'], explanation: 'Use on when something rests on a surface.' },
      { id: 'a1-hp-04', type: 'word_order', prompt: 'Make a correct sentence.', instructionFa: 'کلمات را به ترتیب درست بچین.', words: ['the', 'under', 'is', 'chair.', 'The', 'bag'], acceptedAnswers: ['The bag is under the chair.'], explanation: 'Use subject + is + preposition + place.' },
      { id: 'a1-hp-05', type: 'translate', prompt: 'Translate: «دو صندلی در اتاق وجود دارد.»', instructionFa: 'جمله را به انگلیسی ترجمه کن.', acceptedAnswers: ['There are two chairs in the room.'], explanation: 'Use there are because chairs is plural.' }
    ]
  },

  ...EXPANDED_LESSONS,
  ...INTERMEDIATE_LESSONS,
];
export function getPublicLessons() {
  return LESSONS.map(({ exercises, ...lesson }) => ({
    ...lesson,
    stageAvailability: getLessonStageAvailability({ ...lesson, exercises, ...(getLessonStageData(lesson.id) || {}) }),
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
