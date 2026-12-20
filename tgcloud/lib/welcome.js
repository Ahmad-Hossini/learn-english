export const CHANNEL_URL = 'https://t.me/EnglishPathHQ';
export const MINI_APP_URL = 'https://app9033694492.tgcloud.ai/';

export function buildStartReply() {
  return {
    text: [
      'Welcome to Learn English! 👋',
      '',
      'Build practical English skills with short, structured lessons, vocabulary practice, and progress tracking.',
      '',
      'How to get started:',
      '1. Join our channel for learning tips and updates.',
      '2. Open the learning app.',
      '3. Choose your level and complete your first lesson.',
      '',
      'A little practice every day makes a real difference.',
      '',
      'ــــــــــــــــــــــــــــ',
      '',
      'به Learn English خوش آمدید! 👋',
      '',
      'با درس‌های کوتاه و سطح‌بندی‌شده، تمرین واژگان و پیگیری پیشرفت، انگلیسی را کاربردی و قدم‌به‌قدم یاد بگیرید.',
      '',
      'برای شروع:',
      '۱. برای دریافت نکته‌ها و آموزش‌های جدید به کانال ما بپیوندید.',
      '۲. وارد محیط آموزش شوید.',
      '۳. سطح خود را انتخاب کنید و اولین درس را آغاز کنید.',
      '',
      'هر روز کمی تمرین کنید و قدم‌به‌قدم پیشرفت کنید.'
    ].join('\n'),
    reply_markup: {
      inline_keyboard: [
        [{ text: '📢 Join the Channel | عضویت در کانال', url: CHANNEL_URL }],
        [{ text: '🚀 Start Learning | شروع آموزش', web_app: { url: MINI_APP_URL } }]
      ]
    }
  };
}
