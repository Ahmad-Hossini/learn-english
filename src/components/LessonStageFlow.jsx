import AudioButton from './AudioButton.jsx';
import LessonMediaStrip from './LessonMediaStrip.jsx';
import AlphabetFoundation from './AlphabetFoundation.jsx';
import { getLessonSkillFocus } from '../lib/skillMap.js';
import './LessonStageFlow.css';

const STAGES = [
  ['learn', 'Learn', 'آموزش'],
  ['examples', 'Examples', 'مثال‌ها'],
  ['listen', 'Listen', 'شنیداری'],
  ['practice', 'Practice', 'تمرین'],
  ['create', 'Create', 'ساخت جمله'],
  ['test', 'Test', 'آزمون'],
  ['review', 'Review', 'مرور'],
];

export default function LessonStageFlow({
  lesson, lang = 'en', rtl = false, activeStage, onStageChange,
  practice, stageData, stageAnswer, onStageAnswer,
  stageFeedback, onSubmitStage, onContinueStage, testIndex = 0, busy = false,
}) {
  const fa = lang === 'fa';
  const isAlphabetLesson = lesson.id === 'pre-a1-alphabet-sounds';
  const examples = lesson.examples || [];
  const vocabulary = lesson.vocabulary || [];
  const title = fa ? (lesson.titleFa || lesson.title) : lesson.title;
  const explanation = fa ? (lesson.explanationFa || lesson.explanation) : lesson.explanation;
  const pattern = fa ? (lesson.patternFa || lesson.pattern) : lesson.pattern;
  const stageReady = {
    learn: Boolean(explanation || pattern),
    examples: examples.length > 0,
    listen: examples.some((item) => typeof item.en === 'string' && item.en.trim()),
    practice: Array.isArray(lesson.exercises) && lesson.exercises.length > 0,
    create: Boolean(stageData?.createTask),
    test: Boolean(stageData?.assessmentExercises?.length),
    review: vocabulary.length > 0 || Boolean(practice),
  };
  const visibleStages = STAGES.filter((stage) => stageReady[stage[0]]);
  const activeStageIndex = Math.max(0, visibleStages.findIndex((stage) => stage[0] === activeStage));
  const skillFocus = getLessonSkillFocus(lesson.id);

  return (
    <div className={'lesson-flow' + (rtl ? ' lesson-flow-rtl' : '')} dir={rtl ? 'rtl' : 'ltr'}>
      <header className="lesson-flow-heading">
        <small>{fa ? 'درس' : 'LESSON'}</small>
        <h1>{title}</h1>
        <p>{fa ? (lesson.descriptionFa || lesson.description) : lesson.description}</p>
        {!!skillFocus.length && <div className="lesson-skill-focus">
          <span>{fa ? 'تمرکز این درس' : 'SKILL FOCUS'}</span>
          {skillFocus.map((skill) => <em key={skill.key}>{fa ? skill.fa : skill.en}</em>)}
        </div>}
      </header>

      <div className="lesson-stage-progress">
        <div><small>{fa ? 'مرحله' : 'STEP'} {activeStageIndex + 1} {fa ? 'از' : 'OF'} {visibleStages.length}</small><b>{fa ? visibleStages[activeStageIndex]?.[2] : visibleStages[activeStageIndex]?.[1]}</b></div>
        <div className="lesson-stage-progress-track"><span style={{ width: (((activeStageIndex + 1) / Math.max(visibleStages.length, 1)) * 100) + '%' }} /></div>
      </div>
      <nav className="lesson-stage-tabs" aria-label={fa ? 'مراحل درس' : 'Lesson stages'}>
        {visibleStages.map((stage, index) => (
          <button key={stage[0]} type="button"
            className={activeStage === stage[0] ? 'selected' : ''}
            aria-current={activeStage === stage[0] ? 'step' : undefined}
            aria-label={(fa ? stage[2] : stage[1]) + ' ' + (index + 1)}
            onClick={() => onStageChange(stage[0])}>
            <small>{fa ? stage[2] : stage[1]}</small>
          </button>
        ))}
      </nav>

      {!isAlphabetLesson && <LessonMediaStrip vocabulary={vocabulary} examples={examples} fa={fa}/>} 

      {isAlphabetLesson && ['learn','examples','listen','practice'].includes(activeStage) && <AlphabetFoundation stage={activeStage} fa={fa} practice={practice}/>}

      {!isAlphabetLesson && activeStage === 'learn' && <section className="lesson-stage-panel">
        <small className="lesson-stage-eyebrow">{fa ? 'یاد بگیر' : 'LEARN'}</small>
        {pattern && <div className="lesson-pattern" dir="auto">{pattern}</div>}
        {explanation && <p>{explanation}</p>}
      </section>}

      {!isAlphabetLesson && activeStage === 'examples' && <section className="lesson-stage-panel">
        <small className="lesson-stage-eyebrow">{fa ? 'مثال‌ها' : 'EXAMPLES'}</small>
        <h2>{fa ? 'نمونه جمله‌ها' : 'Example sentences'}</h2>
        <div className="lesson-learn-examples">
          {examples.map((item, index) => <article className="lesson-example" key={index}>
            <div>
              <b dir="ltr">{item.en}</b>
              {item.fa && <p className="lesson-translation">{item.fa}</p>}
              {item.pronunciationFa && fa && <small className="lesson-pronunciation" dir="rtl">{item.pronunciationFa}</small>}
            </div>
          </article>)}
        </div>
      </section>}

      {!isAlphabetLesson && activeStage === 'listen' && <section className="lesson-stage-panel">
        <small className="lesson-stage-eyebrow">{fa ? 'شنیداری' : 'LISTEN'}</small>
        <h2>{fa ? 'گوش بده و تکرار کن' : 'Listen and repeat'}</h2>
        <p>{fa ? 'هر جمله را گوش بده، معنی را درک کن و سپس با صدای بلند تکرار کن.' : 'Listen to each sentence, understand it, then repeat it aloud.'}</p>
        <div className="lesson-learn-examples">
          {examples.map((item, index) => <article className="lesson-example" key={index}>
            <div><b dir="ltr">{item.en}</b>{item.fa && <p className="lesson-translation">{item.fa}</p>}</div>
            <AudioButton text={item.en} label={fa ? 'پخش صوت' : 'Play audio'}/>
          </article>)}
        </div>
      </section>}

      {!isAlphabetLesson && activeStage === 'practice' && <section className="lesson-stage-panel">
        <small className="lesson-stage-eyebrow">{fa ? 'تمرین' : 'PRACTICE'}</small>
        {practice}
      </section>}

      {activeStage === 'create' && <section className="lesson-stage-panel">
        <small className="lesson-stage-eyebrow">{fa ? 'خودت بساز' : 'CREATE'}</small>
        <h2>{fa ? 'یک پاسخ از خودت بساز' : 'Create your own response'}</h2>
        {stageData?.createTask ? <>
          <p>{stageData.createTask.instructionFa && fa ? stageData.createTask.instructionFa : stageData.createTask.prompt}</p>
          <textarea className="lesson-create-input" value={stageAnswer} onChange={(event) => onStageAnswer(event.target.value)}
            rows={3} maxLength={300} placeholder={fa ? 'پاسخ انگلیسی خودت را بنویس…' : 'Write your own English response…'} dir="auto"/>
          {stageFeedback && <div className={'feedback '+(stageFeedback.correct?'good':'bad')}>
            <b>{stageFeedback.correct ? (fa?'آفرین!':'Saved successfully!') : (fa?'دوباره تلاش کن':'Try again')}</b>
            <p>{stageFeedback.feedback}</p>
            {stageFeedback.correctAnswer && <small>{fa?'نمونه پاسخ: ':'Example: '}{stageFeedback.correctAnswer}</small>}
          </div>}
          {stageFeedback?.correct
            ? <button className="primary" onClick={onContinueStage}>{fa?'رفتن به آزمون':'Continue to test'} →</button>
            : stageAnswer.trim() && <button className="primary" disabled={busy} onClick={onSubmitStage}>{busy ? (fa?'در حال بررسی…':'Checking…') : (fa?'بررسی پاسخ':'Check answer')}</button>}
        </> : <p>{fa?'در حال آماده‌سازی تمرین…':'Loading writing task…'}</p>}
      </section>}

      {activeStage === 'test' && <section className="lesson-stage-panel">
        <small className="lesson-stage-eyebrow">{fa ? 'آزمون' : 'TEST'}</small>
        <h2>{fa ? 'آزمون پایان درس' : 'Lesson test'}</h2>
        {stageData?.assessmentExercises?.length ? (() => {
          const question = stageData.assessmentExercises[testIndex];
          if (!question) return <p>{fa?'آزمون پایان یافت.':'Test complete.'}</p>;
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
              {stageFeedback.mastery && <p>{fa?'نتیجه آزمون: ':'Test score: '}{stageFeedback.mastery.score}% · {stageFeedback.mastery.passed?(fa?'تسلط تأیید شد':'Mastery achieved'):(fa?'هنوز به حد نصاب نرسیده‌ای':'Mastery not reached yet')}</p>}
            </div>}
            {stageFeedback?.correct
              ? <button className="primary" onClick={onContinueStage}>{testIndex+1<stageData.assessmentExercises.length?(fa?'سؤال بعدی':'Next question'):(fa?'پایان آزمون':'Finish test')} →</button>
              : stageAnswer.trim() && <button className="primary" disabled={busy} onClick={onSubmitStage}>{busy?(fa?'در حال بررسی…':'Checking…'):(fa?'ثبت پاسخ':'Submit answer')}</button>}
          </>;
        })() : <p>{fa?'آزمون این درس هنوز آماده نیست.':'Test not available yet.'}</p>}
      </section>}

      {activeStage === 'review' && <section className="lesson-stage-panel">
        <small className="lesson-stage-eyebrow">{fa ? 'مرور' : 'REVIEW'}</small>
        <h2>{fa ? 'واژه‌های این درس' : 'Lesson vocabulary'}</h2>
        {vocabulary.map((item, index) => <article className="lesson-review-word" key={index}>
          <div><b>{item.word}</b><p>{item.meaning}</p><small dir="ltr">{item.example}</small></div>
          {item.example && <AudioButton text={item.example} label={fa ? 'گوش کن' : 'Listen'}/>}
        </article>)}
      </section>}
    </div>
  );
}
