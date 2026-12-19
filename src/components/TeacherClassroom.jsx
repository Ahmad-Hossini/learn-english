import { useMemo, useState } from 'react';
import AudioButton from './AudioButton.jsx';
import './TeacherClassroom.css';

function makeSlides(lesson, lang) {
  const fa = lang === 'fa';
  const slides = [];
  slides.push({
    kind: 'intro',
    eyebrow: fa ? 'امروز یاد می‌گیریم' : 'TODAY WE WILL LEARN',
    heading: fa ? (lesson.patternFa || lesson.pattern) : lesson.pattern,
    body: fa ? (lesson.explanationFa || lesson.explanation) : lesson.explanation,
    teacher: fa ? 'سلام! خوش آمدی. آماده‌ای با هم یاد بگیریم؟' : 'Hello! Welcome. Are you ready to learn with me?',
    tip: fa ? 'اول گوش کن، بعد با صدای بلند تکرار کن.' : 'Listen first, then say it out loud.'
  });
  (lesson.examples || []).forEach((item) => slides.push({
    kind: 'example',
    eyebrow: fa ? 'بشنو و تکرار کن' : 'LISTEN AND REPEAT',
    heading: item.en,
    body: fa ? item.fa : (item.fa || ''),
    pronunciation: item.pronunciationFa,
    audio: item.en,
    teacher: fa ? 'به من گوش کن. حالا تو هم این جمله را تکرار کن.' : 'Listen to me. Now repeat this sentence.',
    tip: fa ? 'به ترتیب کلمات و صدای هر بخش دقت کن.' : 'Notice the word order and each sound.'
  }));
  (lesson.vocabulary || []).forEach((item) => slides.push({
    kind: 'word',
    eyebrow: fa ? 'واژه جدید' : 'NEW WORD',
    heading: item.word,
    body: item.meaning,
    detail: item.example,
    pronunciation: item.examplePronunciationFa,
    audio: item.example,
    teacher: fa ? 'این واژه را یاد بگیر و در یک جمله استفاده کن.' : 'Learn this word and use it in a sentence.',
    tip: fa ? 'یک بار گوش کن و دو بار تکرار کن.' : 'Listen once and repeat twice.'
  }));
  return slides;
}

export default function TeacherClassroom({ lesson, lang = 'en', rtl = false, onBack, onPractice }) {
  const [slide, setSlide] = useState(0);
  const slides = useMemo(() => makeSlides(lesson, lang), [lesson, lang]);
  const current = slides[Math.min(slide, slides.length - 1)] || slides[0];
  const fa = lang === 'fa';
  const title = fa ? (lesson.titleFa || lesson.title) : lesson.title;
  const previous = () => setSlide(value => Math.max(0, value - 1));
  const next = () => setSlide(value => Math.min(slides.length - 1, value + 1));

  return (
    <section className={'private-classroom' + (rtl ? ' classroom-rtl' : '')} dir={rtl ? 'rtl' : 'ltr'}>
      <div className="classroom-topbar">
        <button type="button" className="classroom-back" onClick={onBack}>← {fa ? 'بازگشت به درس' : 'Back to lesson'}</button>
        <span>{fa ? 'کلاس خصوصی' : 'PRIVATE LESSON'}</span>
      </div>
      <header className="classroom-heading">
        <small>{fa ? 'امروز با خانم الینا' : 'YOUR PERSONAL TEACHER'}</small>
        <h1>{title}</h1>
        <p>{fa ? 'ببین، گوش کن، تکرار کن و یاد بگیر.' : 'Watch, listen, repeat and learn.'}</p>
      </header>

      <div className="classroom-stage">
        <section className="teacher-scene" aria-label={fa ? 'خانم الینا در حال آموزش' : 'Ms. Elina teaching'}>
          <div className="scene-light"></div>
          <div className="teacher-avatar" data-mood={current.kind === 'intro' ? 'welcome' : current.kind === 'example' ? 'speaking' : 'pointing'}>
            <div className="avatar-hair-back"></div>
            <div className="avatar-neck"></div>
            <div className="avatar-face">
              <span className="avatar-fringe"></span>
              <i className="avatar-eye eye-left"></i><i className="avatar-eye eye-right"></i>
              <i className="avatar-brow brow-left"></i><i className="avatar-brow brow-right"></i>
              <i className="avatar-nose"></i><i className="avatar-mouth"></i>
            </div>
            <div className="avatar-hair-front"></div>
            <div className="avatar-body"><span className="avatar-shirt"></span><span className="avatar-jacket"></span></div>
            <div className="avatar-arm arm-left"><span className="avatar-hand"></span></div>
            <div className="avatar-arm arm-right"><span className="avatar-hand"></span></div>
          </div>
          <div className="teacher-nameplate"><b>{fa ? 'خانم الینا' : 'Ms. Elina'}</b><span>{fa ? 'معلم انگلیسی تو' : 'Your English teacher'}</span></div>
          <div className="teacher-speech" key={slide}>{current.teacher}</div>
        </section>

        <section className="teaching-board" aria-live="polite">
          <div className="board-top"><span>{current.eyebrow}</span><small>{slide + 1} / {slides.length}</small></div>
          <div className={'board-content board-' + current.kind}>
            {current.kind === 'example' && <span className="board-label">{fa ? 'جمله انگلیسی' : 'ENGLISH SENTENCE'}</span>}
            <h2 dir="auto">{current.heading}</h2>
            {current.pronunciation && <div className="board-pronunciation" dir="auto">{fa ? 'تلفظ تقریبی:' : 'Pronunciation:'} {current.pronunciation}</div>}
            {current.body && <p dir="auto">{current.body}</p>}
            {current.detail && <div className="board-detail" dir="ltr">{current.detail}</div>}
            {current.audio && <AudioButton text={current.audio} label={fa ? 'پخش تلفظ' : 'Play pronunciation'} />}
          </div>
          <div className="board-tip"><span>✦</span>{current.tip}</div>
          <div className="board-dots">{slides.map((item, index) => <button key={index} type="button" aria-label={'Slide ' + (index + 1)} className={index === slide ? 'active' : ''} onClick={() => setSlide(index)} />)}</div>
        </section>
      </div>

      <div className="classroom-controls">
        <button type="button" onClick={previous} disabled={slide === 0}>← {fa ? 'قبلی' : 'Previous'}</button>
        <span>{fa ? 'قدم‌به‌قدم با الینا' : 'One step at a time'}</span>
        <button type="button" onClick={next} disabled={slide >= slides.length - 1}>{fa ? 'بعدی' : 'Next'} →</button>
      </div>
      <div className="classroom-note">{fa ? 'یادگیری وقتی کامل می‌شود که خودت هم تمرین کنی.' : 'Learning sticks when you practise it yourself.'}</div>
      <button type="button" className="classroom-practice" onClick={onPractice}>{fa ? 'حالا خودم تمرین می‌کنم' : 'Now let me practise'} <span>→</span></button>
    </section>
  );
}
