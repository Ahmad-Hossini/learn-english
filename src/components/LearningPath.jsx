import './LearningPath.css';

const AVAILABLE_COURSE_LEVELS = ['PRE-A1', 'A1'];

const levelDetails = {
  'PRE-A1': {
    faTitle: 'از صفر شروع می‌کنم',
    enTitle: 'I am starting from zero',
    faDescription: 'حروف، صداها و اولین کلمه‌ها و جمله‌ها',
    enDescription: 'Letters, sounds, first words and simple sentences',
    faTag: 'مناسب شروع‌کنندگان',
    enTag: 'For complete beginners'
  },
  A1: {
    faTitle: 'مقدماتی را کمی بلدم',
    enTitle: 'I know some basic English',
    faDescription: 'ساخت جمله و مکالمه‌های ساده روزمره',
    enDescription: 'Build sentences and handle simple daily conversations',
    faTag: 'مقدماتی',
    enTag: 'Elementary'
  }
};

export default function LearningPath({ level, availableLevels = [], lessons = [], completed = new Set(), onChangeLevel, onOpenLesson, lang = 'fa' }) {
  const fa = lang === 'fa';
  const nextLesson = lessons.find(item => item.unlocked !== false && !completed.has(item.id));
  const doneCount = lessons.filter(item => completed.has(item.id)).length;

  return (
    <section className="learning-path">
      <header className="learning-path-header">
        <small className="eyebrow">{fa ? 'مسیر یادگیری تو' : 'YOUR LEARNING PATH'}</small>
        <h1>{fa ? 'از همین‌جا انگلیسی را شروع کن' : 'Start learning English here'}</h1>
        <p className="muted">{fa ? 'سطح مناسب را انتخاب کن؛ ما قدم بعدی را به تو نشان می‌دهیم.' : 'Choose your level. We will guide you through the next step.'}</p>
      </header>

      <div className="learning-level-picker">
        <h2>{fa ? 'الان در چه سطحی هستی؟' : 'What is your current level?'}</h2>
        <p>{fa ? 'اگر مطمئن نیستی، از صفر شروع کن. هر زمان خواستی می‌توانی سطح را تغییر بدهی.' : 'Not sure? Start from zero. You can change your level at any time.'}</p>
        <div className="learning-level-cards">
          {AVAILABLE_COURSE_LEVELS.filter(item => availableLevels.includes(item)).map(item => {
            const detail = levelDetails[item];
            const selected = level === item;
            return (
              <button type="button" key={item} className={'learning-level-card ' + (selected ? 'selected' : '')} onClick={() => onChangeLevel(item)} aria-pressed={selected}>
                <span className="learning-level-card-top"><b>{item === 'PRE-A1' ? 'Pre-A1' : 'A1'}</b><span>{selected ? '✓' : '→'}</span></span>
                <strong>{fa ? detail.faTitle : detail.enTitle}</strong>
                <small>{fa ? detail.faDescription : detail.enDescription}</small>
                <em>{fa ? detail.faTag : detail.enTag}</em>
              </button>
            );
          })}
        </div>
      </div>

      <div className="learning-course-summary">
        <div><small>{fa ? 'دوره فعلی' : 'CURRENT COURSE'}</small><b>{level === 'PRE-A1' ? 'Pre-A1' : level}</b></div>
        <div><small>{fa ? 'پیشرفت' : 'PROGRESS'}</small><b>{doneCount} / {lessons.length} {fa ? 'درس' : 'lessons'}</b></div>
      </div>

      <div className="learning-daily-heading">
        <h2>{fa ? 'درس‌ها به ترتیب' : 'Lessons in order'}</h2>
        <span>{fa ? 'یکی‌یکی پیش برو' : 'One step at a time'}</span>
      </div>
      {lessons.length ? lessons.map((item, index) => {
        const done = completed.has(item.id);
        const locked = item.unlocked === false;
        const current = nextLesson && nextLesson.id === item.id;
        return (
          <button type="button" className={'course learning-lesson ' + (locked ? 'locked' : '') + (current ? ' current' : '')} disabled={locked} key={item.id} onClick={() => onOpenLesson(item)}>
            <span className={'number ' + (done ? 'done' : '')}>{done ? '✓' : index + 1}</span>
            <span className="grow"><b>{fa && item.titleFa ? item.titleFa : item.title}</b><em>{fa && item.descriptionFa ? item.descriptionFa : item.description}</em><small>{done ? (fa ? 'تکمیل‌شده' : 'COMPLETED') : locked ? (fa ? 'ابتدا درس قبلی را کامل کن' : 'Complete the previous lesson first') : current ? (fa ? 'درس بعدی تو' : 'YOUR NEXT LESSON') : (fa ? 'آماده یادگیری' : 'READY TO LEARN')}</small></span>
            <i>{locked ? '🔒' : '→'}</i>
          </button>
        );
      }) : <div className="learning-empty">{fa ? 'برای این سطح هنوز درسی منتشر نشده است.' : 'No lessons are published for this level yet.'}</div>}
    </section>
  );
}
