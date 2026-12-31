import AudioButton from './AudioButton.jsx';
import { getLessonImageSources } from '../lib/lessonImages.js';

function handlePhotoError(event) {
  const image = event.currentTarget;
  const fallback = image.dataset.fallbackSrc;
  if (fallback && image.src !== fallback && !image.dataset.fallbackTried) {
    image.dataset.fallbackTried = 'true';
    image.src = fallback;
    return;
  }
  image.hidden = true;
  image.parentElement.dataset.imageError = 'true';
}

export default function LessonMediaStrip({ vocabulary = [], examples = [], fa = false }) {
  const cards = vocabulary.slice(0, 4);
  const fallback = examples.slice(0, 2).map((item) => ({ word: item.en, meaning: item.fa || '', example: item.en, examplePronunciationFa: item.pronunciationFa }));
  const items = cards.length ? cards : fallback;
  if (!items.length) return null;

  return (
    <section className="lesson-media-strip" aria-label={fa ? 'تصویر واقعی، تلفظ و صدا' : 'Photo vocabulary and pronunciation'}>
      <div className="lesson-media-heading"><b>{fa ? 'ببین، گوش بده، تلفظ کن' : 'SEE · HEAR · SAY'}</b><small>{fa ? 'عکس + صدا + تلفظ' : 'Photos · Audio · Pronunciation'}</small></div>
      <div className="lesson-media-grid">
        {items.map((item, index) => {
          const word = item.word || item.en || '';
          const example = item.example || item.en || '';
          const pronunciation = item.examplePronunciationFa || item.pronunciationFa;
          const [photoUrl, fallbackUrl] = getLessonImageSources(word);
          return <article className="lesson-media-card" key={word.toLowerCase() + index}>
            <div className="lesson-media-visual" data-fallback={word} aria-label={fa ? `تصویر ${word}` : `Photo of ${word}`}>
              {photoUrl && <img src={photoUrl} data-fallback-src={fallbackUrl} alt={word} loading="lazy" decoding="async" onError={handlePhotoError}/>}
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
