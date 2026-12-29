import AudioButton from './AudioButton.jsx';

const VISUALS = {
  apple: '🍎', book: '📘', cat: '🐈', dog: '🐕', egg: '🥚', water: '💧', drink: '🥤', read: '📖', map: '🗺️', sun: '☀️', sit: '🪑', pen: '🖊️', pin: '📌', pan: '🍳', man: '🧍', bag: '🎒',
  work: '💼', study: '📚', 'every day': '📅', coffee: '☕', live: '🏠', like: '❤️', family: '👨‍👩‍👧',
  mother: '👩', father: '👨', sister: '👧', brother: '👦', house: '🏡', home: '🏠', room: '🛋️',
  table: '🪑', chair: '🪑', pen: '🖊️', pencil: '✏️', phone: '📱', school: '🏫', car: '🚗',
};

export default function LessonMediaStrip({ vocabulary = [], examples = [], fa = false }) {
  const cards = vocabulary.slice(0, 4);
  const fallback = examples.slice(0, 2).map((item) => ({ word: item.en, meaning: item.fa || '', example: item.en, examplePronunciationFa: item.pronunciationFa }));
  const items = cards.length ? cards : fallback;
  if (!items.length) return null;
  return (
    <section className="lesson-media-strip" aria-label={fa ? 'تصویر، تلفظ و صدا' : 'Visual vocabulary and pronunciation'}>
      <div className="lesson-media-heading"><b>{fa ? 'ببین، گوش بده، تلفظ کن' : 'SEE · HEAR · SAY'}</b><small>{fa ? 'تصویر + صدا + تلفظ' : 'Visuals · Audio · Pronunciation'}</small></div>
      <div className="lesson-media-grid">
        {items.map((item, index) => {
          const word = item.word || item.en || '';
          const key = word.toLowerCase().replace(/[.!?]/g, '').trim();
          const example = item.example || item.en || '';
          const pronunciation = item.examplePronunciationFa || item.pronunciationFa;
          return <article className="lesson-media-card" key={key + index}>
            <span className="lesson-media-visual" role="img" aria-label={word}>{VISUALS[key] || '🔎'}</span>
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
