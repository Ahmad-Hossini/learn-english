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
  practice, createDraft, onCreateDraft, stageData, stageAnswer, onStageAnswer,
  stageFeedback, onSubmitStage, onContinueStage, testIndex = 0, busy = false,
}) {
  const fa = lang === 'fa';
  const examples = lesson.examples || [];
  const vocabulary = lesson.vocabulary || [];
  const labels = (stage) => fa ? stage[2] : stage[1];
  const title = fa ? (lesson.titleFa || lesson.title) : lesson.title;
  const explanation = fa ? (lesson.explanationFa || lesson.explanation) : lesson.explanation;
  const pattern = fa ? (lesson.patternFa || lesson.pattern) : lesson.pattern;
  const stageReady = {
    learn: Boolean(lesson.explanation || lesson.explanationFa || lesson.pattern || lesson.patternFa),
    examples: examples.length > 0,
    listen: examples.some((item) => typeof item.en === 'string' && item.en.trim()),
    practice: Array.isArray(lesson.exercises) && lesson.exercises.length > 0,
    create: Boolean(stageData?.createTask),
    test: Boolean(stageData?.assessmentExercises?.length),
    review: vocabulary.length > 0 || Boolean(practice),
  };
  const visibleStages = STAGES.filter((stage) => stageReady[stage[0]]);

  return (
    <div className={'lesson-flow' + (rtl ? ' lesson-flow-rtl' : '')} dir={rtl ? 'rtl' : 'ltr'}>
      <header className="lesson-flow-heading">
        <small>{fa ? 'درس فعلی' : 'CURRENT LESSON'}</small>
        <h1>{title}</h1>
        <p>{fa ? (lesson.descriptionFa || lesson.description) : lesson.description}</p>
      </header>
      <nav className="lesson-stage-tabs" aria-label={fa ? 'مراحل درس' : 'Lesson stages'}>
        {visibleStages.map((stage) => (
          <button key={stage[0]} type="button"
            className={activeStage === stage[0] ? 'selected' : ''}
            aria-current={activeStage === stage[0] ? 'step' : undefined}
            onClick={() => onStageChange(stage[0])}>
            <span>{String(STAGES.findIndex((item) => item[0] === stage[0]) + 1).padStart(2, '0')}</span>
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
          <div><b dir="ltr">{item.en}</b>{item.fa && <p>{item.fa}</p>}{item.pronunciationFa && <small className="lesson-pronunciation" dir="rtl">{item.pronunciationFa}</small>}</div>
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
        {stageData?.createTask ? <>
          <p>{stageData.createTask.instructionFa && fa ? stageData.createTask.instructionFa : stageData.createTask.prompt}</p>
          <textarea className="lesson-create-input" value={stageAnswer} onChange={(event) => onStageAnswer(event.target.value)}
            rows={4} maxLength={300} placeholder={fa ? 'جمله انگلیسی خودت را اینجا بنویس…' : 'Write your own English sentence…'} dir="auto"/>
          {stageFeedback && <div className={'feedback '+(stageFeedback.correct?'good':'bad')}>
            <b>{stageFeedback.correct ? (fa?'آفرین! پاسخ ثبت شد.':'Saved successfully!') : (fa?'هنوز درست نیست':'Try again')}</b>
            <p>{stageFeedback.feedback}</p>
            {stageFeedback.correctAnswer && <small>{fa?'نمونه پاسخ: ':'Example: '}{stageFeedback.correctAnswer}</small>}
          </div>}
          {stageFeedback?.correct
            ? <button className="primary" onClick={onContinueStage}>{fa?'رفتن به آزمون':'Continue to test'} →</button>
            : stageAnswer.trim() && <button className="primary" disabled={busy} onClick={onSubmitStage}>{busy ? (fa?'در حال بررسی…':'Checking…') : (fa?'بررسی و ذخیره':'Check and save')}</button>}
        </> : <p>{fa?'تمرین مستقل این درس در حال بارگذاری است…':'Loading this lesson’s writing task…'}</p>}
      </section>}

      {activeStage === 'test' && <section className="lesson-stage-panel">
        <small className="lesson-stage-eyebrow">{fa ? '۶. سنجش تسلط' : '06 · MASTERY TEST'}</small>
        <h2>{fa ? 'آزمون مستقل پایان درس' : 'Independent lesson test'}</h2>
        {stageData?.assessmentExercises?.length ? (() => {
          const question = stageData.assessmentExercises[testIndex];
          if (!question) return <p>{fa?'آزمون این درس پایان یافت.':'This lesson test is complete.'}</p>;
          return <>
            <div className="bar"><span style={{width:(((testIndex+1)/stageData.assessmentExercises.length)*100)+'%'}}/></div>
            <small>{fa?'پرسش':'Question'} {testIndex+1} / {stageData.assessmentExercises.length}</small>
            <h3>{question.prompt}</h3>
            {question.options?.length
              ? <div className="options">{question.options.map(option=><button type="button" key={option} className={stageAnswer===option?'selected':''} onClick={()=>onStageAnswer(option)}>{option}</button>)}</div>
              : <input className="lesson-create-input" value={stageAnswer} onChange={event=>onStageAnswer(event.target.value)} placeholder={fa?'پاسخ انگلیسی':'Your English answer'} dir="auto"/>}
            {stageFeedback && <div className={'feedback '+(stageFeedback.correct?'good':'bad')}>
              <b>{stageFeedback.correct?(fa?'درست است':'Correct'):(fa?'دوباره تلاش کن':'Try again')}</b>
              <p>{stageFeedback.feedback}</p>
              {stageFeedback.correctAnswer && <small>{fa?'پاسخ درست: ':'Correct answer: '}{stageFeedback.correctAnswer}</small>}
              {stageFeedback.mastery && <p>{fa?'امتیاز آزمون: ':'Test score: '}{stageFeedback.mastery.score}% · {stageFeedback.mastery.passed?(fa?'تسلط تأیید شد':'Mastery achieved'):(fa?'هنوز به حد نصاب تسلط نرسیده‌ای':'Mastery not reached yet')}</p>}
            </div>}
            {stageFeedback?.correct
              ? <button className="primary" onClick={onContinueStage}>{testIndex+1<stageData.assessmentExercises.length?(fa?'سؤال بعدی':'Next question'):(fa?'پایان آزمون و مرور':'Finish test and review')} →</button>
              : stageAnswer.trim() && <button className="primary" disabled={busy} onClick={onSubmitStage}>{busy?(fa?'در حال بررسی…':'Checking…'):(fa?'ثبت پاسخ':'Submit answer')}</button>}
          </>;
        })() : <p>{fa?'آزمون اختصاصی این درس هنوز آماده نشده است.':'A dedicated test is not available for this lesson yet.'}</p>}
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
