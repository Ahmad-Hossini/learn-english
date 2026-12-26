import AudioButton from './AudioButton.jsx';
import './LessonStageFlow.css';

const STAGES = [
  ['learn', 'Learn', 'آموزش'],
  ['examples', 'Examples', 'مثال‌ها'],
  ['listen', 'Listen', 'شنیداری'],
  ['practice', 'Practice', 'تمرین'],
  ['create', 'Create', 'تولید جمله'],
  ['test', 'Test', 'آزمون'],
  ['review', 'Review', 'مرور'],
];

export default function LessonStageFlow({
  lesson, lang = 'en', rtl = false, activeStage, onStageChange,
  practice, createDraft, onCreateDraft,
}) {
  const fa = lang === 'fa';
  const examples = lesson.examples || [];
  const vocabulary = lesson.vocabulary || [];
  const available = lesson.stageAvailability || {};
  const labels = (stage) => fa ? stage[2] : stage[1];
  const title = fa ? (lesson.titleFa || lesson.title) : lesson.title;
  const explanation = fa ? (lesson.explanationFa || lesson.explanation) : lesson.explanation;
  const pattern = fa ? (lesson.patternFa || lesson.pattern) : lesson.pattern;
  const isAuthoredTest = Boolean(available.test && Array.isArray(lesson.assessmentExercises) && lesson.assessmentExercises.length);

  return (
    <div className={'lesson-flow' + (rtl ? ' lesson-flow-rtl' : '')} dir={rtl ? 'rtl' : 'ltr'}>
      <header className="lesson-flow-heading">
        <small>{fa ? 'درس فعلی' : 'CURRENT LESSON'}</small>
        <h1>{title}</h1>
        <p>{fa ? (lesson.descriptionFa || lesson.description) : lesson.description}</p>
      </header>
      <nav className="lesson-stage-tabs" aria-label={fa ? 'مراحل درس' : 'Lesson stages'}>
        {STAGES.map((stage, index) => (
          <button key={stage[0]} type="button"
            className={activeStage === stage[0] ? 'selected' : ''}
            aria-current={activeStage === stage[0] ? 'step' : undefined}
            onClick={() => onStageChange(stage[0])}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <small>{labels(stage)}</small>
          </button>
        ))}
      </nav>

      {activeStage === 'learn' && <section className="lesson-stage-panel">
        <small className="lesson-stage-eyebrow">{fa ? '۱. مفهوم را درک کن' : '01 · UNDERSTAND'}</small>
        <h2>{fa ? 'ساختار اصلی' : 'Key pattern'}</h2>
        <div className="lesson-pattern" dir="auto">{pattern || '—'}</div>
        <p>{explanation || (fa ? 'توضیح این بخش هنوز آماده نشده است.' : 'The explanation for this stage is not available yet.')}</p>
      </section>}

      {activeStage === 'examples' && <section className="lesson-stage-panel">
        <small className="lesson-stage-eyebrow">{fa ? '۲. در مثال‌ها ببین' : '02 · EXAMPLES'}</small>
        <h2>{fa ? 'مثال‌های کاربردی' : 'Examples in context'}</h2>
        {examples.map((item, index) => <article className="lesson-example" key={index}>
          <div><b dir="ltr">{item.en}</b>{item.fa && <p>{item.fa}</p>}{item.pronunciationFa && <small>{item.pronunciationFa}</small>}</div>
          <AudioButton text={item.en} label={fa ? 'گوش کن' : 'Listen'}/>
        </article>)}
      </section>}

      {activeStage === 'listen' && <section className="lesson-stage-panel">
        <small className="lesson-stage-eyebrow">{fa ? '۳. گوش بده و تکرار کن' : '03 · LISTEN'}</small>
        <h2>{fa ? 'به تلفظ دقت کن' : 'Listen and repeat'}</h2>
        <p>{fa ? 'هر جمله را پخش کن، با صدای بلند تکرار کن و سپس بدون نگاه کردن دوباره بگو.' : 'Play each sentence, repeat it aloud, then try saying it again without looking.'}</p>
        {examples.map((item, index) => <article className="lesson-example" key={index}>
          <div><b dir="ltr">{item.en}</b>{item.fa && <p>{item.fa}</p>}</div>
          <AudioButton text={item.en} label={fa ? 'پخش' : 'Play'}/>
        </article>)}
      </section>}

      {activeStage === 'practice' && <section className="lesson-stage-panel">
        <small className="lesson-stage-eyebrow">{fa ? '۴. با راهنمایی تمرین کن' : '04 · GUIDED PRACTICE'}</small>
        <h2>{fa ? 'تمرین هدایت‌شده' : 'Guided practice'}</h2>
        {practice}
      </section>}

      {activeStage === 'create' && <section className="lesson-stage-panel">
        <small className="lesson-stage-eyebrow">{fa ? '۵. خودت جمله بساز' : '05 · CREATE'}</small>
        <h2>{fa ? 'یک جمله از خودت بساز' : 'Create your own sentence'}</h2>
        <p>{fa ? 'با استفاده از ساختار این درس، یک جمله تازه و مربوط به زندگی خودت بنویس. این پیش‌نویس فعلاً فقط در همین نشست نگه داشته می‌شود و هنوز به‌عنوان پاسخ ارزیابی‌شده ثبت نمی‌شود.' : 'Write an original sentence using this lesson’s pattern. This draft stays in the current session and is not yet saved or assessed.'}</p>
        <textarea className="lesson-create-input" value={createDraft} onChange={(event) => onCreateDraft(event.target.value)}
          rows={4} maxLength={300} placeholder={fa ? 'جمله انگلیسی خودت را اینجا بنویس…' : 'Write your own English sentence…'} dir="auto"/>
        <small className="lesson-stage-note">{fa ? 'برای ارزیابی و ذخیره این بخش، مرحله اتصال امن آن به سرور هنوز باقی مانده است.' : 'Server-side evaluation and saving for this stage are not implemented yet.'}</small>
      </section>}

      {activeStage === 'test' && <section className="lesson-stage-panel lesson-stage-unavailable">
        <small className="lesson-stage-eyebrow">{fa ? '۶. سنجش تسلط' : '06 · MASTERY TEST'}</small>
        <h2>{fa ? 'آزمون مستقل پایان درس' : 'Independent lesson test'}</h2>
        <p>{isAuthoredTest
          ? (fa ? 'مجموعه سؤال‌های آزمون برای این درس آماده است؛ اتصال اجرای آزمون در گام بعدی انجام می‌شود.' : 'The authored assessment is available; its secure test flow will be connected next.')
          : (fa ? 'برای جلوگیری از اعلام تسلط کاذب، تمرین‌های تکراری فعلی را به‌عنوان آزمون مستقل استفاده نمی‌کنیم. سؤال‌های اختصاصی این درس باید ابتدا طراحی و در سمت سرور ارزیابی شوند.' : 'To avoid false mastery claims, existing practice items are not reused as a final test. Dedicated questions must first be authored and evaluated securely on the server.')}
        </p>
        <span>{fa ? 'در دست آماده‌سازی' : 'In development'}</span>
      </section>}

      {activeStage === 'review' && <section className="lesson-stage-panel">
        <small className="lesson-stage-eyebrow">{fa ? '۷. مرور و تثبیت' : '07 · REVIEW'}</small>
        <h2>{fa ? 'واژه‌های این درس را مرور کن' : 'Review this lesson'}</h2>
        {vocabulary.map((item, index) => <article className="lesson-review-word" key={index}>
          <div><b>{item.word}</b><p>{item.meaning}</p><small dir="ltr">{item.example}</small></div>
          {item.example && <AudioButton text={item.example} label={fa ? 'گوش کن' : 'Listen'}/>}
        </article>)}
        <p className="lesson-stage-note">{fa ? 'زمان‌بندی مرور فاصله‌دار از بخش مرور اصلی برنامه پیگیری می‌شود.' : 'Spaced-review scheduling is currently handled by the main Review section.'}</p>
      </section>}
    </div>
  );
}
