export const ALPHABET_LETTERS = [
 ['A','اِی','apple','سیب','🍎','/æ/'],['B','بی','book','کتاب','📘','/b/'],['C','سی','cat','گربه','🐱','/k/'],
 ['D','دی','dog','سگ','🐶','/d/'],['E','ای','egg','تخم‌مرغ','🥚','/ɛ/'],['F','اِف','fish','ماهی','🐟','/f/'],
 ['G','جی','goat','بز','🐐','/g/'],['H','اِیچ','hat','کلاه','🧢','/h/'],['I','آی','insect','حشره','🦋','/ɪ/'],
 ['J','جِی','juice','آب‌میوه','🧃','/dʒ/'],['K','کِی','kite','بادبادک','🪁','/k/'],['L','اِل','lion','شیر','🦁','/l/'],
 ['M','اِم','moon','ماه','🌙','/m/'],['N','اِن','nest','لانه','🪺','/n/'],['O','اُو','octopus','اختاپوس','🐙','/ɑː/'],
 ['P','پی','pizza','پیتزا','🍕','/p/'],['Q','کیو','queen','ملکه','👑','/kw/'],['R','آر','rabbit','خرگوش','🐰','/r/'],
 ['S','اِس','sun','خورشید','☀️','/s/'],['T','تی','tiger','ببر','🐯','/t/'],['U','یو','umbrella','چتر','☂️','/ʌ/'],
 ['V','وی','van','ون','🚐','/v/'],['W','دابِل‌یو','water','آب','💧','/w/'],['X','اِکس','box','جعبه','📦','/ks/'],
 ['Y','وای','yo-yo','یویو','🪀','/j/'],['Z','زی','zebra','گورخر','🦓','/z/'],
] .map(([letter,name,word,meaning,visual,sound])=>({letter,name,word,meaning,visual,sound,vowel:'AEIOU'.includes(letter)}));
const INDIVIDUAL_WORD_AUDIO = {
  A: 'a-is-for-apple.wav',
  B: 'b-is-for-book.wav',
  C: 'c-is-for-cat.wav',
  D: 'd-is-for-dog.wav',
  E: 'e-is-for-egg.wav',
};

export function getAlphabetAudioFallback(letter, kind = 'letter') {
  const key = String(letter || '').toUpperCase();
  if (!/^[A-Z]$/.test(key)) return null;
  if (kind === 'word') return INDIVIDUAL_WORD_AUDIO[key] || null;
  return `alphabet-letter-${key.toLowerCase()}.wav`;
}
