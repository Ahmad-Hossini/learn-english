import AudioButton from './AudioButton.jsx';

// A free photo endpoint keeps the visual layer independent from the lesson data.
// Vocabulary and examples remain untouched; only their visual presentation changes.
function getPhotoUrl(word) {
  const query = String(word || '').replace(/\s*\/.*$/, '').replace(/[^\p{L}\p{N}\s-]/gu, '').trim();
  if (!query) return '';
  return `https://loremflickr.com/480/360/${encodeURIComponent(query)}?lock=${[...query.toLowerCase()].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) >>> 0, 7)}`;
}

function handlePhotoError(event) {
  event.currentTarget.hidden = true;
  event.currentTarget.parentElement.dataset.imageError = 'true';
}

export default function LessonMediaStrip({ vocabulary = [], examples = [], fa = false }) {
  const cards = vocabulary.slice(0, 4);
  const fallback = examples.slice(0, 2).map((item) => ({ word: item.en, meaning: item.fa || '', example: item.en, examplePronunciationFa: item.pronunciationFa }));
  const items = cards.length ? cards : fallback;
  if (!items.length) return null;

  return (
    <section className="lesson-media-strip" aria-label={fa ? 'تصویر واقعی، تلفظ و صدا' : 'Photo vocabulary and pronunciation'}>
      <div className="lesson-media-heading"><b>{fa ? 'ببین، گوش بده، تلفظ کن' : 'SEE · HEAR · SAY'}</b><small>{fa ? 'عکس واقعی + صدا + تلفظ' : 'Real photos · Audio · Pronunciation'}</small></div>
      <div className="lesson-media-grid">
        {items.map((item, index) => {
          const word = item.word || item.en || '';
          const example = item.example || item.en || '';
          const pronunciation = item.examplePronunciationFa || item.pronunciationFa;
          const photoUrl = getPhotoUrl(word);
          return <article className="lesson-media-card" key={word.toLowerCase() + index}>
            <div className="lesson-media-visual" data-fallback={word} aria-label={fa ? `تصویر ${word}` : `Photo of ${word}`}>
              {photoUrl && <img src={photoUrl} alt={word} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={handlePhotoError}/>}
            </div>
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
