import './LearningPath.css';

const tracks = [
  { id: 'beginner', titleFa: 'مبتدی', titleEn: 'Beginner', descriptionFa: 'از الفبا و تلفظ تا مکالمه‌های ضروری روزمره.', descriptionEn: 'From alphabet and pronunciation to essential daily conversations.', levels: ['PRE-A1', 'A1'], status: 'active', icon: '🌱' },
  { id: 'intermediate', titleFa: 'متوسط', titleEn: 'Intermediate', descriptionFa: 'مکالمه مستقل، سفر، کار و توضیح تجربه‌ها.', descriptionEn: 'Independent conversations, travel, work and sharing experiences.', levels: ['A2', 'B1'], status: 'planned', icon: '🚀' },
  { id: 'advanced', titleFa: 'پیشرفته', titleEn: 'Advanced', descriptionFa: 'بحث، مذاکره، ارائه و ارتباط حرفه‌ای.', descriptionEn: 'Discussion, negotiation, presentations and professional communication.', levels: ['B2', 'C1', 'C2'], status: 'planned', icon: '🏆' }
];

export default function LearningPath({ level, availableLevels = [], lessons = [], completed = new Set(), onChangeLevel, onOpenLesson, lang = 'fa' }) {
  const fa = lang === 'fa';
  const activeTrack = tracks.find(track => track.levels.includes(level))?.id || 'beginner';
  const trackTitle = track => fa ? track.titleFa : track.titleEn;
  const trackDescription = track => fa ? track.descriptionFa : track.descriptionEn;

  return (
    <section className="learning-path">
      <small className="eyebrow">{fa ? 'مسیر یادگیری شما' : 'YOUR LEARNING JOURNEY'}</small>
      <h1>{fa ? 'قدم‌به‌قدم انگلیسی صحبت کن' : 'Learn to speak English step by step'}</h1>
      <p className="muted">{fa ? 'هر سطح با موقعیت‌های واقعی، تمرین روزانه و آزمون پایان درس پیش می‌رود.' : 'Every level uses real-life situations, daily practice and lesson assessments.'}</p>

      <div className="learning-track-grid">
        {tracks.map(track => {
          const selected = activeTrack === track.id;
          const ready = track.status === 'active' && track.levels.some(item => availableLevels.includes(item));
          return (
            <article key={track.id} className={'learning-track ' + (selected ? 'selected' : '') + (ready ? ' available' : ' coming-soon')}>
              <div className="learning-track-top"><span className="learning-track-icon">{track.icon}</span><span className={'learning-track-status ' + (ready ? 'ready' : '')}>{ready ? (fa ? 'فعال' : 'Available') : (fa ? 'به‌زودی' : 'Coming soon')}</span></div>
              <h2>{trackTitle(track)}</h2>
              <p>{trackDescription(track)}</p>
              <small>{track.levels.join(' · ')}</small>
            </article>
          );
        })}
      </div>

      <div className="learning-current-level">
        <div><b>{fa ? 'مسیر فعال' : 'Active course'}</b><small>{fa ? 'سطح شروع خود را انتخاب کن' : 'Choose your starting course'}</small></div>
        <div className="learning-level-options">
          {tracks[0].levels.filter(item => availableLevels.includes(item)).map(item => (
            <button type="button" key={item} className={level === item ? 'active' : ''} onClick={() => onChangeLevel(item)}>{item === 'PRE-A1' ? 'Pre-A1' : item}</button>
          ))}
        </div>
      </div>

      <div className="learning-daily-heading">
        <div><small className="eyebrow">{fa ? 'یادگیری با موقعیت واقعی' : 'REAL-LIFE PRACTICE'}</small><h2>{fa ? 'درس‌های مسیر مبتدی' : 'Beginner learning path'}</h2></div>
        <span>{lessons.length} {fa ? 'درس' : 'lessons'}</span>
      </div>
      {lessons.length ? lessons.map((item, index) => {
        const done = completed.has(item.id);
        const locked = item.unlocked === false;
        return (
          <button type="button" className={'course learning-lesson ' + (locked ? 'locked' : '')} disabled={locked} key={item.id} onClick={() => onOpenLesson(item)}>
            <span className={'number ' + (done ? 'done' : '')}>{done ? '✓' : index + 1}</span>
            <span className="grow"><small>{item.duration} {fa ? 'دقیقه' : 'min'} · {item.exercises?.length || 0} {fa ? 'تمرین' : 'exercises'}</small><b>{fa && item.titleFa ? item.titleFa : item.title}</b><em>{fa && item.descriptionFa ? item.descriptionFa : item.description}</em></span>
            <i>{locked ? '🔒' : '→'}</i>
          </button>
        );
      }) : <div className="learning-empty">{fa ? 'درس‌های این سطح هنوز آماده نشده‌اند.' : 'Lessons for this level are not available yet.'}</div>}
      <div className="learning-path-note">{fa ? 'سطح متوسط و پیشرفته در نقشه محصول تعریف شده‌اند و محتوای آن‌ها در فازهای بعدی ساخته می‌شود. انتخاب آن‌ها تا آماده‌شدن درس‌ها غیرفعال است.' : 'Intermediate and advanced tracks are part of the roadmap. They will become selectable when their lessons are ready.'}</div>
    </section>
  );
}
