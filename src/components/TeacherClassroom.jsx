import { useMemo, useState } from 'react';
import AudioButton from './AudioButton.jsx';
import './TeacherClassroom.css';

const textFor = (value, lang, fallback = '') => lang === 'fa' ? (value || fallback) : (fallback || value || '');

export default function TeacherClassroom({ lesson, lang = 'en', rtl = false, onBack, onPractice }) {
  const [slide, setSlide] = useState(0);
  const [teacherMood, setTeacherMood] = useState('teaching');
  const slides = useMemo(() => {
    const items = [
      { kind: 'pattern', title: lang === 'fa' ? 'ساختار درس' : 'Today’s lesson', heading: lang === 'fa' ? (lesson.patternFa || lesson.pattern) : lesson.pattern, body: lang === 'fa' ? (lesson.explanationFa || lesson.explanation) : lesson.explanation },
      ...(lesson.examples || []).slice(0, 3).map((item) => ({ kind: 'example', title: lang === 'fa' ? 'مثال' : 'Example', heading: item.en, body: item.fa, pronunciation: item.pronunciationFa, audio: item.en })),
      ...(lesson.vocabulary || []).slice(0, 3).map((item) => ({ kind: 'word', title: lang === 'fa' ? 'واژه جدید' : 'New word', heading: item.word, body: item.meaning, detail: item.example, audio: item.example }))
    ];
    return items;
  }, [lesson, lang]);
  const current = slides[slide] || slides[0];
  const title = lang === 'fa' ? (lesson.titleFa || lesson.title) : lesson.title;
  const previous = () => { setSlide(value => Math.max(0, value - 1)); setTeacherMood('pointing'); };
  const next = () => { setSlide(value => Math.min(slides.length - 1, value + 1)); setTeacherMood('teaching'); };
  return (
    <section className={'private-classroom' + (rtl ? ' classroom-rtl' : '')} dir={rtl ? 'rtl' : 'ltr'}>
      <div className="classroom-topbar">
        <button type="button" className="classroom-back" onClick={onBack}>← {lang === 'fa' ? 'بازگشت به درس' : 'Back to lesson'}</button>
        <span>{lang === 'fa' ? 'کلاس خصوصی' : 'PRIVATE CLASS'}</span>
      </div>
      <div className="classroom-heading">
        <small>{lang === 'fa' ? 'معلم مجازی شما' : 'YOUR PERSONAL TEACHER'}</small>
        <h1>{title}</h1>
      </div>
      <div className={'classroom-stage mood-' + teacherMood}>
        <div className="teacher-panel" aria-label={lang === 'fa' ? 'تصویر معلم مجازی' : 'Virtual teacher'}>
          <div className="teacher-glow"></div>
          <div className="teacher-avatar-art" aria-hidden="true">
            <div className="teacher-hair"></div><div className="teacher-neck"></div>
            <div className="teacher-face"><i className="teacher-eye left"></i><i className="teacher-eye right"></i><i className="teacher-smile"></i></div>
            <div className="teacher-body"><span className="teacher-collar"></span></div>
          </div>
          <div className="teacher-caption"><b>{lang === 'fa' ? 'خانم الینا' : 'Ms. Elina'}</b><small>{lang === 'fa' ? 'معلم انگلیسی' : 'English teacher'}</small></div>
          <span className="teacher-status"><i></i>{lang === 'fa' ? 'در حال تدریس' : 'Teaching'}</span>
        </div>
        <div className="teaching-board" aria-live="polite">
          <div className="board-top"><span>{current.title}</span><small>{slide + 1} / {slides.length}</small></div>
          <div className={'board-content board-' + current.kind}>
            <h2 dir="auto">{current.heading}</h2>
            <p dir="auto">{current.body}</p>
            {current.pronunciation && <small className="board-pronunciation">{current.pronunciation}</small>}
            {current.detail && <div className="board-detail" dir="ltr">{current.detail}</div>}
            {current.audio && <AudioButton text={current.audio} label={lang === 'fa' ? 'گوش کن' : 'Listen'} />}
          </div>
          <div className="board-dots">{slides.map((item, index) => <button key={index} type="button" aria-label={'Slide ' + (index + 1)} className={index === slide ? 'active' : ''} onClick={() => {setSlide(index);setTeacherMood('pointing');}} />)}</div>
        </div>
      </div>
      <div className="classroom-controls">
        <button type="button" onClick={previous} disabled={slide === 0}>← {lang === 'fa' ? 'قبلی' : 'Previous'}</button>
        <span>{lang === 'fa' ? 'با هم قدم‌به‌قدم یاد می‌گیریم' : 'Learn one step at a time'}</span>
        <button type="button" onClick={next} disabled={slide >= slides.length - 1}>{lang === 'fa' ? 'بعدی' : 'Next'} →</button>
      </div>
      <div className="classroom-note">{lang === 'fa' ? 'هر وقت آماده بودی، تمرین همین درس را انجام بده.' : 'When you are ready, practise what you have learned.'}</div>
      <button type="button" className="classroom-practice" onClick={onPractice}>{lang === 'fa' ? 'شروع تمرین درس' : 'Start lesson practice'} <span>→</span></button>
    </section>
  );
}
