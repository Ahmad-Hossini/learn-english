import { useMemo, useState } from 'react';
import AudioButton from './AudioButton.jsx';
import './GuidedLesson.css';

export default function GuidedLesson({ lesson, lang = 'en', rtl = false }) {
  const fa = lang === 'fa';
  const [revealed, setRevealed] = useState(false);
  const examples = useMemo(() => lesson.examples || [], [lesson]);
  const vocabulary = useMemo(() => lesson.vocabulary || [], [lesson]);
  const firstExample = examples[0];
  const firstWord = vocabulary[0];
  const title = fa ? (lesson.titleFa || lesson.title) : lesson.title;
  const objective = fa ? (lesson.descriptionFa || lesson.description) : lesson.description;
  const pattern = fa ? (lesson.patternFa || lesson.pattern) : lesson.pattern;
  const explanation = fa ? (lesson.explanationFa || lesson.explanation) : lesson.explanation;

  return (
    <div className={'guided-lesson' + (rtl ? ' guided-lesson-rtl' : '')} dir={rtl ? 'rtl' : 'ltr'}>
      <header className="guided-hero">
        <span className="guided-eyebrow">{fa ? 'مسیر یادگیری' : 'YOUR LEARNING SESSION'}</span>
        <h1>{title}</h1>
        <p>{objective}</p>
        <div className="guided-goal"><span aria-hidden="true">◎</span><span>{fa ? 'هدف امروز: بتوانی آموخته‌ات را در یک موقعیت واقعی استفاده کنی.' : 'Today’s goal: use what you learn in a real situation.'}</span></div>
      </header>

      <section className="guided-section" aria-labelledby="guided-understand">
        <div className="guided-section-heading"><span className="guided-step">01</span><div><h2 id="guided-understand">{fa ? 'اول درک کن' : 'Understand in context'}</h2><p>{fa ? 'قبل از حفظ‌کردن، معنی و کاربرد را بفهم.' : 'Understand the meaning and situation before memorising.'}</p></div></div>
        <div className="guided-pattern"><small>{fa ? 'ساختار اصلی' : 'KEY PATTERN'}</small><h3 dir="auto">{pattern}</h3><p>{explanation}</p></div>
        {firstExample && <article className="guided-example">
          <div className="guided-example-copy"><small>{fa ? 'نمونه در یک موقعیت واقعی' : 'EXAMPLE IN CONTEXT'}</small><strong dir="ltr">{firstExample.en}</strong>{fa && <span>{firstExample.fa}</span>}{firstExample.pronunciationFa && fa && <em>{fa ? 'تلفظ تقریبی: ' : 'Pronunciation: '}{firstExample.pronunciationFa}</em>}</div>
          <AudioButton text={firstExample.en} label={fa ? 'گوش کن' : 'Listen'}/>
        </article>}
      </section>

      {examples.length > 1 && <section className="guided-section">
        <div className="guided-section-heading"><span className="guided-step">02</span><div><h2>{fa ? 'الگو را در مثال‌های دیگر ببین' : 'Notice the pattern'}</h2><p>{fa ? 'به شباهت‌ها و تفاوت‌های جمله‌ها توجه کن.' : 'Compare how the pattern works in different sentences.'}</p></div></div>
        <div className="guided-example-list">{examples.slice(1).map((item) => <article className="guided-example" key={item.en}><div className="guided-example-copy"><strong dir="ltr">{item.en}</strong>{fa && <span>{item.fa}</span>}{item.pronunciationFa && fa && <em>{item.pronunciationFa}</em>}</div><AudioButton text={item.en} label={fa ? 'گوش کن' : 'Listen'}/></article>)}</div>
      </section>}

      {vocabulary.length > 0 && <section className="guided-section">
        <div className="guided-section-heading"><span className="guided-step">{examples.length > 1 ? '03' : '02'}</span><div><h2>{fa ? 'واژگان را در جمله یاد بگیر' : 'Learn words in sentences'}</h2><p>{fa ? 'هر واژه را همراه با کاربردش یاد بگیر.' : 'Learn each word with an example, not in isolation.'}</p></div></div>
        <div className="guided-vocabulary">{vocabulary.map((item) => <article className="guided-word" key={item.word}><div><strong>{item.word}</strong><span>{item.meaning}</span><small dir="ltr">{item.example}</small></div><AudioButton text={item.example} label={fa ? 'گوش کن' : 'Listen'}/></article>)}</div>
      </section>}

      <section className="guided-retrieval">
        <span className="guided-eyebrow">{fa ? 'یادآوری فعال' : 'ACTIVE RECALL'}</span>
        <h2>{fa ? 'بدون نگاه‌کردن، چه چیزی یادت مانده؟' : 'Can you remember it without looking?'}</h2>
        <p>{fa ? 'اول خودت تلاش کن. سپس پاسخ را ببین و با صدای بلند تکرار کن.' : 'Try to recall the phrase first. Then reveal it and say it aloud.'}</p>
        <div className="guided-recall-prompt">{fa ? 'عبارت یا جمله‌ای که تازه یاد گرفتی چیست؟' : 'What was the key phrase or sentence?'}</div>
        {revealed ? <div className="guided-recall-answer"><strong dir="ltr">{firstExample?.en || firstWord?.word || pattern}</strong>{fa && firstExample?.fa && <span>{firstExample.fa}</span>}</div> : <button type="button" className="guided-reveal" onClick={() => setRevealed(true)}>{fa ? 'نمایش پاسخ' : 'Reveal the answer'}</button>}
        {revealed && <button type="button" className="guided-reveal" onClick={() => setRevealed(false)}>{fa ? 'دوباره پنهان کن' : 'Hide and try again'}</button>}
        {firstExample && <div className="guided-recall-audio"><AudioButton text={firstExample.en} label={fa ? 'یک بار دیگر گوش کن' : 'Listen again'}/></div>}
      </section>
      <p className="guided-reminder">{fa ? 'حالا تمرین‌های پایین صفحه را انجام بده. پاسخ‌ها بررسی می‌شوند و اشتباهاتت برای مرور ثبت می‌شوند.' : 'Now complete the practice below. Your answers are checked and mistakes are saved for review.'}</p>
    </div>
  );
}
