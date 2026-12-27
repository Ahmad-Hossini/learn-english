import './LearningPath.css';

const AVAILABLE_COURSE_LEVELS = ['PRE-A1', 'A1'];

export default function LearningPath({ level, availableLevels = [], lessons = [], completed = new Set(), onChangeLevel, onOpenLesson, lang = 'fa' }) {
  const fa = lang === 'fa';

  return (
    <section className="learning-path">
      <header className="learning-path-header">
        <small className="eyebrow">{fa ? 'مسیر یادگیری' : 'LEARNING PATH'}</small>
        <h1>{fa ? 'قدم‌به‌قدم انگلیسی یاد بگیر' : 'Learn English step by step'}</h1>
        <p className="muted">{fa ? 'یک درس را شروع کن و با تمرین، آن را یاد بگیر.' : 'Start one lesson and learn by practising.'}</p>
      </header>

      {availableLevels.length > 1 && <div className="learning-current-level">
        <b>{fa ? 'سطح' : 'Level'}</b>
        <div className="learning-level-options">
          {AVAILABLE_COURSE_LEVELS.filter(item => availableLevels.includes(item)).map(item => (
            <button type="button" key={item} className={level === item ? 'active' : ''} onClick={() => onChangeLevel(item)}>{item === 'PRE-A1' ? 'Pre-A1' : item}</button>
          ))}
        </div>
      </div>}

      <div className="learning-daily-heading">
        <h2>{fa ? 'درس‌های شما' : 'Your lessons'}</h2>
        <span>{lessons.length}</span>
      </div>
      {lessons.length ? lessons.map((item, index) => {
        const done = completed.has(item.id);
        const locked = item.unlocked === false;
        return (
          <button type="button" className={'course learning-lesson ' + (locked ? 'locked' : '')} disabled={locked} key={item.id} onClick={() => onOpenLesson(item)}>
            <span className={'number ' + (done ? 'done' : '')}>{done ? '✓' : index + 1}</span>
            <span className="grow"><b>{fa && item.titleFa ? item.titleFa : item.title}</b><em>{fa && item.descriptionFa ? item.descriptionFa : item.description}</em></span>
            <i>{locked ? '🔒' : '→'}</i>
          </button>
        );
      }) : <div className="learning-empty">{fa ? 'هنوز درسی برای این سطح آماده نیست.' : 'No lessons are available for this level yet.'}</div>}
    </section>
  );
}
