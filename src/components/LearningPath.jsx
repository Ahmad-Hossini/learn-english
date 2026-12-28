import './LearningPath.css';
import { getLessonSkillFocus } from '../lib/skillMap.js';

const levelLabel = (value) => value === 'PRE-A1' ? 'Pre-A1' : value;
const levelDescriptions = {
  'PRE-A1': { fa: 'از حروف و صداها شروع کن', en: 'Start with letters and sounds' },
  A1: { fa: 'جمله‌های ساده و مکالمه روزمره', en: 'Simple sentences and daily conversations' },
  A2: { fa: 'ارتباط در موقعیت‌های روزمره', en: 'Communicate in everyday situations' },
  B1: { fa: 'بیان تجربه‌ها و نظرها', en: 'Share experiences and opinions' },
  B2: { fa: 'گفتگوی مستقل و دقیق‌تر', en: 'Communicate with more independence' },
  C1: { fa: 'زبان پیشرفته و حرفه‌ای', en: 'Advanced and professional English' },
  C2: { fa: 'درک و بیان پیشرفته', en: 'Highly advanced communication' },
};

export default function LearningPath({
  level, availableLevels = [], lessons = [], completed = new Set(),
  onChangeLevel, onOpenLesson, lang = 'fa',
}) {
  const fa = lang === 'fa';
  const nextLesson = lessons.find((item) => item.unlocked !== false && !completed.has(item.id));
  const doneCount = lessons.filter((item) => completed.has(item.id)).length;
  const percent = lessons.length ? Math.round((doneCount / lessons.length) * 100) : 0;

  return (
    <section className="learning-path">
      <header className="learning-path-header">
        <small className="eyebrow">{fa ? 'مسیر یادگیری' : 'LEARNING PATH'}</small>
        <h1>{fa ? 'قدم‌به‌قدم، انگلیسی واقعی' : 'Build real English, step by step'}</h1>
        <p className="muted">{fa ? 'هر جلسه کوتاه است و یک مهارت مشخص را تقویت می‌کند.' : 'Short sessions. One clear learning goal at a time.'}</p>
      </header>

      <div className="learning-path-overview">
        <div className="learning-path-level">
          <div>
            <small>{fa ? 'سطح فعلی' : 'CURRENT LEVEL'}</small>
            <strong>{levelLabel(level)}</strong>
            <span>{(levelDescriptions[level] || levelDescriptions.A1)[fa ? 'fa' : 'en']}</span>
          </div>
          {availableLevels.length > 1 && (
            <label className="learning-level-select">
              <span>{fa ? 'تغییر سطح' : 'Change level'}</span>
              <select value={level} onChange={(event) => onChangeLevel(event.target.value)} aria-label={fa ? 'سطح یادگیری' : 'Learning level'}>
                {availableLevels.map((value) => <option key={value} value={value}>{levelLabel(value)}</option>)}
              </select>
            </label>
          )}
        </div>
        <div className="learning-progress-line">
          <div className="learning-progress-copy">
            <span>{fa ? 'پیشرفت این مسیر' : 'COURSE PROGRESS'}</span>
            <b>{doneCount} / {lessons.length}</b>
          </div>
          <div className="learning-progress-track"><span style={{ width: percent + '%' }} /></div>
          <small>{percent}% {fa ? 'تکمیل شده' : 'completed'}</small>
        </div>
      </div>

      {nextLesson && (
        <button type="button" className="learning-next-card" onClick={() => onOpenLesson(nextLesson)}>
          <span className="learning-next-kicker">{fa ? 'قدم بعدی تو' : 'YOUR NEXT STEP'} <span>{nextLesson.duration} {fa ? 'دقیقه' : 'min'}</span></span>
          <strong>{fa && nextLesson.titleFa ? nextLesson.titleFa : nextLesson.title}</strong>
          <span className="learning-next-description">{fa && nextLesson.descriptionFa ? nextLesson.descriptionFa : nextLesson.description}</span>
          <span className="learning-next-action">{fa ? 'شروع یادگیری' : 'Start learning'} <span aria-hidden="true">→</span></span>
        </button>
      )}

      <div className="learning-list-heading">
        <div><h2>{fa ? 'درس‌های این سطح' : 'Lessons in this level'}</h2><p>{fa ? 'به ترتیب پیش برو؛ هر درس پایه درس بعدی است.' : 'Follow the sequence. Each lesson builds on the last.'}</p></div>
        <span>{lessons.length} {fa ? 'درس' : 'lessons'}</span>
      </div>

      <ol className="learning-lesson-list">
        {lessons.map((item, index) => {
          const done = completed.has(item.id);
          const locked = item.unlocked === false;
          const current = nextLesson?.id === item.id;
          const skills = getLessonSkillFocus(item.id);
          return (
            <li key={item.id}>
              <button type="button" className={'learning-lesson-row' + (done ? ' is-done' : '') + (current ? ' is-current' : '') + (locked ? ' is-locked' : '')}
                disabled={locked} onClick={() => onOpenLesson(item)}>
                <span className="learning-lesson-number">{done ? '✓' : String(index + 1).padStart(2, '0')}</span>
                <span className="learning-lesson-copy">
                  <strong>{fa && item.titleFa ? item.titleFa : item.title}</strong>
                  <small>{fa && item.descriptionFa ? item.descriptionFa : item.description}</small>
                  <span className="learning-skill-tags">
                    {skills.slice(0, 3).map((skill) => <em key={skill.key}>{fa ? skill.fa : skill.en}</em>)}
                  </span>
                </span>
                <span className="learning-lesson-status" aria-label={done ? (fa ? 'تکمیل‌شده' : 'Completed') : locked ? (fa ? 'قفل‌شده' : 'Locked') : current ? (fa ? 'درس بعدی' : 'Next lesson') : (fa ? 'آماده' : 'Ready')}>
                  {done ? '✓' : locked ? '⌑' : '›'}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      {!lessons.length && <div className="learning-empty">{fa ? 'برای این سطح هنوز درسی منتشر نشده است.' : 'No lessons are published for this level yet.'}</div>}
      <p className="learning-path-footnote">{fa ? 'نکته: تکمیل درس به معنی تسلط کامل بر زبان نیست؛ مهارت‌ها با تمرین و ارزیابی جداگانه رشد می‌کنند.' : 'Lesson completion is not the same as language proficiency. Skills grow through practice and assessment.'}</p>
    </section>
  );
}
