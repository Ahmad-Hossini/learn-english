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
  ['create', 'Create', 'ساخت مستقل'],
  ['test', 'Test', 'آزمون'],
  ['review', 'Review', 'مرور'],
];

const STAGE_GUIDANCE = {
  learn: ['Understand one new idea before moving on.', 'اول مفهوم اصلی را بفهم؛ هنوز لازم نیست چیزی را حفظ کنی.'],
  examples: ['Notice how the new idea works in real examples.', 'در مثال‌ها ببین مفهوم تازه چطور استفاده می‌شود.'],
  listen: ['Listen more than once. Then repeat aloud.', 'چند بار گوش بده؛ بعد با صدای بلند تکرار کن.'],
  practice: ['Try each small task. Read the feedback before continuing.', 'تمرین‌ها را یکی‌یکی حل کن و بازخورد را بخوان.'],
  create: ['Use what you learned to make a new answer yourself.', 'با آموخته‌هایت یک پاسخ تازه و مستقل بساز.'],
  test: ['Answer without copying the examples.', 'بدون نگاه‌کردن به مثال‌ها پاسخ بده.'],
  review: ['Check what you can now understand and use.', 'بررسی کن اکنون چه چیزی را می‌توانی بفهمی و به‌کار ببری.'],
};

const PART_LABELS = {
  subject: ['Who?', 'چه کسی؟'],
  verb: ['Action', 'چه کاری؟'],
  object: ['What?', 'چه چیزی؟'],
  'am / is / are': ['Be verb', 'فعل بودن'],
  'do / does': ['Question helper', 'کمک‌فعل سؤال'],
  'not': ['Negative', 'منفی‌ساز'],
};

function ConceptVisual({ pattern, fa }) {
  if (!pattern) return null;
  const parts = pattern.split(/\s*\+\s*/).filter(Boolean);
  return (
    <div className="lesson-concept-visual" aria-label={fa ? 'نمای تصویری مفهوم درس' : 'Visual lesson concept'}>
      <small>{fa ? 'نقشهٔ مفهوم' : 'THE IDEA, VISUALLY'}</small>
      <div className="lesson-concept-flow">
        {parts.map((part, index) => {
          const key = part.toLowerCase().replace(/[()]/g, '').trim();
          const label = PART_LABELS[key] || [part, 'بخش جمله'];
          return <div className="lesson-concept-part" key={part + index}>
            <b dir="auto">{part}</b>
            <span>{fa ? label[1] : label[0]}</span>
          </div>;
        })}
      </div>
      <p>{fa ? 'ترتیب بخش‌ها مهم است. هر بخش را جداگانه تشخیص بده، سپس آن‌ها را کنار هم قرار بده.' : 'The order matters. Identify each part, then put the parts together.'}</p>
    </div>
  );
}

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
  const guidance = STAGE_GUIDANCE[activeStage] || STAGE_GUIDANCE.learn;

  return (
    <div className={'lesson-flow' + (rtl ? ' lesson-flow-rtl' : '')} dir={rtl ? 'rtl' : 'ltr'}>
      <header className="lesson-flow-heading">
        <small>{fa ? 'درس' : 'LESSON'}</small>
        <h1>{title}</h1>
        <p>{fa ? (lesson.descriptionFa || lesson.description) : lesson.description}</p>
        <div className="lesson-outcome">
          <span aria-hidden="true">◎</span>
          <div><b>{fa ? 'هدف این درس' : 'YOUR LEARNING GOAL'}</b>
            <p>{fa ? (lesson.outcomeFa || lesson.descriptionFa || lesson.description) : (lesson.outcome || lesson.description)}</p>
          </div>
        </div>
        {!!skillFocus.length && <div className="lesson-skill-focus">
          <span>{fa ? 'مهارت‌هایی که تمرین می‌کنی' : 'SKILLS YOU WILL PRACTISE'}</span>
          {skillFocus.map((skill) => <em key={skill.key}>{fa ? skill.fa : skill.en}</em>)}
        </div>}
      </header>

      <div className="lesson-stage-progress" aria-live="polite">
        <div><small>{fa ? 'پیشرفت درس' : 'LESSON PROGRESS'} · {activeStageIndex + 1} {fa ? 'از' : 'OF'} {visibleStages.length}</small><b>{fa ? visibleStages[activeStageIndex]?.[2] : visibleStages[activeStageIndex]?.[1]}</b></div>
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

      <aside className="lesson-stage-guidance">
        <span aria-hidden="true">{activeStage === 'test' ? '✦' : activeStage === 'listen' ? '♫' : '→'}</span>
        <p>{fa ? guidance[1] : guidance[0]}</p>
      </aside>

      {!isAlphabetLesson && ['learn','examples','listen'].includes(activeStage) && <LessonMediaStrip vocabulary={vocabulary} examples={examples} fa={fa}/>}

      {isAlphabetLesson && ['learn','examples','listen','practice'].includes(activeStage) && <AlphabetFoundation stage={activeStage} fa={fa} practice={practice}/>}

      {!isAlphabetLesson && activeStage === 'learn' && <section className="lesson-stage-panel">
        <small className="lesson-stage-eyebrow">{fa ? '۱ · مفهوم را یاد بگیر' : '01 · UNDERSTAND'}</small>
        {pattern && <ConceptVisual pattern={pattern} fa={fa}/>}
        {explanation && <p>{explanation}</p>}
      </section>}

      {!isAlphabetLesson && activeStage === 'examples' && <section className="lesson-stage-panel">
        <small className="lesson-stage-eyebrow">{fa ? '۲ · در مثال ببین' : '02 · SEE IT IN CONTEXT'}</small>
        <h2>{fa ? 'نمونه‌های واقعی' : 'Examples in context'}</h2>
        <div className="lesson-learn-examples">
          {examples.map((item, index) => <article className="lesson-example" key={index}>
            <div className="lesson-example-copy">
              <small className="lesson-example-number">{fa ? 'مثال' : 'EXAMPLE'} {index + 1}</small>
              <b dir="ltr">{item.en}</b>
              {item.fa && <p className="lesson-translation">{item.fa}</p>}
              {item.pronunciationFa && fa && <small className="lesson-pronunciation" dir="rtl">{item.pronunciationFa}</small>}
            </div>
            <AudioButton text={item.en} label={fa ? 'گوش کن' : 'Listen'}/>
          </article>)}
        </div>
      </section>}

      {!isAlphabetLesson && activeStage === 'listen' && <section className="lesson-stage-panel">
        <small className="lesson-stage-eyebrow">{fa ? '۳ · گوش بده و تکرار کن' : '03 · LISTEN & REPEAT'}</small>
        <h2>{fa ? 'اول گوش کن، بعد تکرار کن' : 'Listen first. Then repeat.'}</h2>
        <p>{fa ? 'به صدا دقت کن. معنی جمله را بفهم و سپس آن را با صدای بلند تکرار کن. لازم نیست سریع صحبت کنی.' : 'Notice the sounds, understand the meaning, then repeat aloud. There is no need to speak quickly.'}</p>
        <div className="lesson-learn-examples">
          {examples.map((item, index) => <article className="lesson-example" key={index}>
            <div><small className="lesson-example-number">{fa ? 'جمله' : 'SENTENCE'} {index + 1}</small><b dir="ltr">{item.en}</b>{item.fa && <p className="lesson-translation">{item.fa}</p>}</div>
            <AudioButton text={item.en} label={fa ? 'پخش صوت' : 'Play audio'}/>
          </article>)}
        </div>
      </section>}

      {!isAlphabetLesson && activeStage === 'practice' && <section className="lesson-stage-panel">
        <small className="lesson-stage-eyebrow">{fa ? '۴ · تمرین هدایت‌شده' : '04 · GUIDED PRACTICE'}</small>
        <h2>{fa ? 'حالا با راهنمایی تمرین کن' : 'Now practise with guidance'}</h2>
        {examples.length > 0 && <div className="lesson-stage-audio-reference"><small>{fa ? 'پیش از پاسخ، دوباره گوش کن' : 'LISTEN TO THE EXAMPLES AGAIN'}</small>{examples.slice(0, 3).map((item, index) => <AudioButton key={index} text={item.en} label={fa ? 'گوش کن' : 'Listen'}/>)}</div>}
        {practice}
      </section>}

      {activeStage === 'create' && <section className="lesson-stage-panel">
        <small className="lesson-stage-eyebrow">{fa ? '۵ · خودت تولید کن' : '05 · CREATE INDEPENDENTLY'}</small>
        <h2>{fa ? 'بدون کپی‌کردن، خودت بساز' : 'Make a new answer yourself'}</h2>
        {stageData?.createTask?.prompt && <div className="lesson-stage-audio-reference"><small>{fa ? 'به دستور تمرین گوش کن' : 'LISTEN TO THE TASK'}</small><AudioButton text={stageData.createTask.prompt} label={fa ? 'گوش کن' : 'Listen'}/></div>}
        {stageData?.createTask ? <>
          <p>{stageData.createTask.instructionFa && fa ? stageData.createTask.instructionFa : stageData.createTask.prompt}</p>
          <textarea className="lesson-create-input" value={stageAnswer} onChange={(event) => onStageAnswer(event.target.value)}
            rows={3} maxLength={300} placeholder={fa ? 'پاسخ انگلیسی خودت را بنویس…' : 'Write your own English response…'} dir="auto"/>
          {stageFeedback && <div className={'feedback '+(stageFeedback.correct?'good':'bad')}>
            <b>{stageFeedback.correct ? (fa?'آفرین!':'Good work!') : (fa?'دوباره تلاش کن':'Try again')}</b>
            <p>{fa ? (stageFeedback.feedbackFa || stageFeedback.feedback) : stageFeedback.feedback}</p>
            {stageFeedback.correctAnswer && <small>{fa?'نمونه پاسخ: ':'Example: '}{stageFeedback.correctAnswer}</small>}
          </div>}
          {stageFeedback?.correct
            ? <button className="primary" onClick={onContinueStage}>{fa?'رفتن به آزمون':'Continue to test'} →</button>
            : stageAnswer.trim() && <button className="primary" disabled={busy} onClick={onSubmitStage}>{busy ? (fa?'در حال بررسی…':'Checking…') : (fa?'بررسی پاسخ':'Check answer')}</button>}
        </> : <p>{fa?'در حال آماده‌سازی تمرین…':'Loading writing task…'}</p>}
      </section>}

      {activeStage === 'test' && <section className="lesson-stage-panel">
        <small className="lesson-stage-eyebrow">{fa ? '۶ · دانش خود را بسنج' : '06 · CHECK YOUR LEARNING'}</small>
        <h2>{fa ? 'آزمون پایان درس' : 'Lesson check'}</h2>
        {stageData?.assessmentExercises?.length ? (() => {
          const question = stageData.assessmentExercises[testIndex];
          if (!question) return <p>{fa?'آزمون پایان یافت.':'Test complete.'}</p>;
          return <>
            <div className="bar"><span style={{width:(((testIndex+1)/stageData.assessmentExercises.length)*100)+'%'}}/></div>
            <small>{fa?'پرسش':'Question'} {testIndex+1} / {stageData.assessmentExercises.length}</small>
            <h3>{question.prompt}</h3><div className="lesson-stage-audio-reference"><AudioButton text={question.prompt} label={fa ? 'شنیدن پرسش' : 'Hear question'}/></div>
            {question.options?.length
              ? <div className="options">{question.options.map(option=><button type="button" key={option} className={stageAnswer===option?'selected':''} onClick={()=>onStageAnswer(option)}>{option}</button>)}</div>
              : <input className="lesson-create-input" value={stageAnswer} onChange={event=>onStageAnswer(event.target.value)} placeholder={fa?'پاسخ انگلیسی':'Your English answer'} dir="auto"/>}
            {stageFeedback && <div className={'feedback '+(stageFeedback.correct?'good':'bad')}>
              <b>{stageFeedback.correct?(fa?'درست است':'Correct'):(fa?'دوباره تلاش کن':'Try again')}</b>
              <p>{fa ? (stageFeedback.feedbackFa || stageFeedback.feedback) : stageFeedback.feedback}</p>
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
        <small className="lesson-stage-eyebrow">{fa ? '۷ · آنچه یاد گرفتی مرور کن' : '07 · REVIEW & REMEMBER'}</small>
        <h2>{fa ? 'واژه‌ها و نکته‌های کلیدی' : 'Key words to remember'}</h2>
        {vocabulary.map((item, index) => <article className="lesson-review-word" key={index}>
          <div><b dir="ltr">{item.word}</b><p>{item.meaning}</p><small dir="ltr">{item.example}</small>
            {fa && item.examplePronunciationFa && <em className="lesson-pronunciation" dir="rtl">{item.examplePronunciationFa}</em>}
          </div>
          {item.example && <AudioButton text={item.example} label={fa ? 'گوش کن' : 'Listen'}/>}
        </article>)}
        <div className="lesson-finish-note"><b>{fa ? 'معیار یادگیری' : 'WHAT COUNTS AS LEARNING'}</b>
          <p>{fa ? 'یادگیری زمانی ثابت می‌شود که بتوانی مفهوم را در یک مثال تازه به‌کار ببری؛ فقط دیدن یا تمام‌کردن درس کافی نیست.' : 'Learning is demonstrated when you can use the idea in a new example—not just when you finish the lesson.'}</p>
        </div>
      </section>}
    </div>
  );
}
