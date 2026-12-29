import AudioButton from './AudioButton.jsx';

const PHOTO_GROUPS = [
  { keys: ['experience','travel','trip','visit','journey','abroad','city','market','yesterday'], src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=640&q=80' },
  { keys: ['opinion','reason','argument','evidence','study','research','report','data','finding'], src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=640&q=80' },
  { keys: ['problem','solution','support','help','advice','suggestion','route','train','bus'], src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=640&q=80' },
  { keys: ['goal','plan','future','intention','arrangement','start','course','meeting'], src: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=640&q=80' },
  { keys: ['book','reading','write','writing','learn','school','teacher'], src: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=640&q=80' },
];
const EMOJI = {
  apple:'🍎', book:'📘', cat:'🐈', dog:'🐕', egg:'🥚', water:'💧', drink:'🥤', read:'📖', map:'🗺️', sun:'☀️', sit:'🪑', pen:'🖊️', pin:'📌', pan:'🍳', man:'🧍', bag:'🎒',
  work:'💼', study:'📚', 'every day':'📅', coffee:'☕', live:'🏠', like:'❤️', family:'👨‍👩‍👧', mother:'👩', father:'👨', sister:'👧', brother:'👦', house:'🏡', home:'🏠', room:'🛋️',
  table:'🪑', chair:'🪑', pencil:'✏️', phone:'📱', school:'🏫', car:'🚗',
};

function photoFor(word, meaning) {
  const value = (String(word) + ' ' + String(meaning || '')).toLowerCase();
  return PHOTO_GROUPS.find(group => group.keys.some(key => value.includes(key)))?.src || null;
}

export default function LessonMediaStrip({ vocabulary = [], examples = [], fa = false }) {
  const cards = vocabulary.slice(0, 4);
  const fallback = examples.slice(0, 2).map(item => ({ word: item.en, meaning: item.fa || '', example: item.en, examplePronunciationFa: item.pronunciationFa }));
  const items = cards.length ? cards : fallback;
  if (!items.length) return null;
  return (
    <section className="lesson-media-strip" aria-label={fa ? 'تصویر، تلفظ و صدا' : 'Visual vocabulary and pronunciation'}>
      <div className="lesson-media-heading"><b>{fa ? 'ببین، گوش بده، تلفظ کن' : 'SEE · HEAR · SAY'}</b><small>{fa ? 'تصویر واقعی + صدا + تلفظ' : 'Real photos · Audio · Pronunciation'}</small></div>
      <div className="lesson-media-grid">
        {items.map((item, index) => {
          const word = item.word || item.en || '';
          const key = word.toLowerCase().replace(/[.!?]/g, '').trim();
          const example = item.example || item.en || '';
          const pronunciation = item.examplePronunciationFa || item.pronunciationFa;
          const photo = photoFor(word, item.meaning);
          return <article className="lesson-media-card" key={key + index}>
            {photo
              ? <img className="lesson-media-photo" src={photo} alt={word} loading="lazy" onError={event => { event.currentTarget.style.display = 'none'; }} />
              : <span className="lesson-media-visual" role="img" aria-label={word}>{EMOJI[key] || '🔎'}</span>}
            <b dir="ltr">{word}</b>
            {item.meaning && <small>{item.meaning}</small>}
            {pronunciation && fa && <em dir="rtl">{pronunciation}</em>}
            {example && <AudioButton text={example} label={fa ? 'گوش کن' : 'Listen'}/>}
          </article>;
        })}
      </div>
    </section>
  );
}
