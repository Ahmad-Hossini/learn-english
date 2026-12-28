import { useEffect, useMemo, useState } from 'react';
import { callEndpoint, telegramUser } from './lib/api.js';
import { getMessages, isRtlLanguage } from './lib/i18n.js';
import BrandMark from './components/BrandMark.jsx';
import { SectionHeading, StatCard } from './components/DisplayComponents.jsx';
import AudioButton from './components/AudioButton.jsx';
import LessonStageFlow from './components/LessonStageFlow.jsx';
import OwnerDashboard from './components/OwnerDashboard.jsx';
import LearningPath from './components/LearningPath.jsx';
const levelLabel=value=>value==='PRE-A1'?'Pre-A1':value;
export default function App(){
 const [lang,setLang]=useState('en'),[tab,setTab]=useState('home'),[dashboard,setDashboard]=useState(null),[ownerDashboard,setOwnerDashboard]=useState(null);
 const [lessons,setLessons]=useState([]),[mistakes,setMistakes]=useState([]),[lesson,setLesson]=useState(null);
 const [step,setStep]=useState(0),[answer,setAnswer]=useState(''),[feedback,setFeedback]=useState(null);
 const [activeStage,setActiveStage]=useState('learn'),[createDraft,setCreateDraft]=useState('');
 const [stageData,setStageData]=useState(null),[stageAnswer,setStageAnswer]=useState(''),[stageFeedback,setStageFeedback]=useState(null),[testIndex,setTestIndex]=useState(0);
 const [loading,setLoading]=useState(true),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const [level,setLevel]=useState('A1'),[goal,setGoal]=useState(10),[availableLevels,setAvailableLevels]=useState(['A1']),[offline,setOffline]=useState(false),[onboardingLevel,setOnboardingLevel]=useState('A1');
 const [theme,setTheme]=useState(()=>{try{return window.localStorage.getItem('learn-english:theme')||'auto';}catch{return 'auto';}});
 const t=getMessages(lang),user=telegramUser(),rtl=isRtlLanguage(lang);
 const displayName=[(dashboard&&dashboard.user.firstName)||(user&&user.first_name),(user&&user.last_name)].filter(Boolean).join(' ')||t.learner;
 const isOwnerAccount=(user&&typeof user.username==='string'&&user.username.toLowerCase()==='ahmadhossinidev');
 const photoUrl=user&&user.photo_url;
 const exercise=lesson&&lesson.exercises?lesson.exercises[step]:null;
 useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=rtl?'rtl':'ltr';},[lang,rtl]);
 useEffect(()=>{const root=document.documentElement,tg=window.Telegram&&window.Telegram.WebApp;const apply=()=>{root.dataset.theme=theme==='auto'?(tg&&tg.colorScheme?tg.colorScheme:'auto'):theme;};apply();if(theme==='auto'&&tg&&tg.onEvent)tg.onEvent('themeChanged',apply);try{window.localStorage.setItem('learn-english:theme',theme);}catch{}return()=>{if(tg&&tg.offEvent)tg.offEvent('themeChanged',apply);};},[theme]);
 const completed=useMemo(()=>new Set((dashboard&&dashboard.progress||[]).filter(x=>x.completed).map(x=>x.lessonId)),[dashboard]);
 async function openOwnerDashboard(){try{const result=await callEndpoint('ownerDashboard');if(result&&result.authorized){setOwnerDashboard(result);setTab('admin');setError('');}else{setError(lang==='fa'?'دسترسی داشبورد مالک تأیید نشد.':'Owner access could not be verified.');}}catch(e){setError((lang==='fa'?'خطا در دریافت داشبورد مالک: ':'Owner dashboard error: ')+e.message);}}
 async function changeOwnerPeriod(period){try{const result=await callEndpoint('ownerDashboard',{period});if(result&&result.authorized)setOwnerDashboard(result);}catch(e){setError(e.message);}}
 async function refresh(){
  const api=window.Telegram&&window.Telegram.WebApp&&window.Telegram.WebApp.Serverless;
  if(!api||!api.call){setLessons([]);setAvailableLevels([]);setOffline(true);setLoading(false);setError(t.offline);return;}
  try{
   const dash=await callEndpoint('getDashboard'),currentLevel=dash.user.level||'A1';
   const results=await Promise.all([callEndpoint('getLessons',{level:currentLevel}),callEndpoint('getMistakes')]);
   setDashboard(dash);setLessons(results[0].lessons);setAvailableLevels(results[0].availableLevels||[currentLevel]);setMistakes(results[1]);setOffline(false);
   try{const admin=await callEndpoint('ownerDashboard');setOwnerDashboard(admin&&admin.authorized?admin:null);}catch{setOwnerDashboard(null);}
   setLevel(results[0].level||currentLevel);setOnboardingLevel(results[0].level||currentLevel);setGoal(dash.user.dailyGoal||10);setLang(dash.user.language||'en');setError('');
   try{if(window.localStorage.getItem('learn-english:onboarding:v1')!=='complete')setTab('onboarding');}catch{setTab('onboarding');}
  }catch(e){setError(e.message);}finally{setLoading(false);}
 }
 useEffect(()=>{refresh();},[]);
 useEffect(()=>{const tg=window.Telegram&&window.Telegram.WebApp,back=tg&&tg.BackButton;if(!back)return;const handleBack=()=>{if(tab==='onboarding')return;if(tab==='lesson')setTab('learn');else if(tab!=='home'&&tab!=='admin')setTab('home');else back.hide();};if(tab==='home')back.hide();else back.show();back.onClick(handleBack);return()=>{back.offClick(handleBack);};},[tab]);
 const learningPlan=dashboard&&dashboard.learningPlan;
 const dueReviewCount=Number((learningPlan&&learningPlan.dueReviewCount)||(dashboard&&dashboard.stats&&dashboard.stats.dueMistakes)||0);
 const plannedLesson=learningPlan&&learningPlan.nextLesson?lessons.find(x=>x.id===learningPlan.nextLesson.id):null;
 const nextLesson=dueReviewCount?null:(plannedLesson&&plannedLesson.unlocked!==false?plannedLesson:lessons.find(x=>x.unlocked!==false&&!completed.has(x.id))||lessons.find(x=>x.unlocked!==false));
 const firstDueMistake=mistakes.find(item=>item.due)||mistakes[0]||null;
 async function changeLevel(value){if(!availableLevels.includes(value)){setError(t.courseUnavailable.replace('{level}',levelLabel(value)));return;}try{await callEndpoint('setLevel',{level:value});const result=await callEndpoint('getLessons',{level:value});setLessons(result.lessons);setLevel(result.level||value);setAvailableLevels(result.availableLevels||availableLevels);setLesson(null);setTab('learn');}catch(e){setError(e.message);}}
 async function finishOnboarding(){setBusy(true);try{await callEndpoint('setLevel',{level:onboardingLevel});const result=await callEndpoint('getLessons',{level:onboardingLevel});setLessons(result.lessons);setLevel(result.level||onboardingLevel);setAvailableLevels(result.availableLevels||availableLevels);try{window.localStorage.setItem('learn-english:onboarding:v1','complete');}catch{}setError('');setTab('learn');}catch(e){setError(e.message);}finally{setBusy(false);}}
 function openLesson(item){if(item.unlocked===false){setError(lang==='fa'?'برای باز شدن این درس، ابتدا درس قبلی را کامل کنید.':'Complete the previous lesson to unlock this one.');return;}setError('');setLesson(item);setStep(0);setAnswer('');setFeedback(null);setCreateDraft('');setStageAnswer('');setStageFeedback(null);setStageData(null);setTestIndex(0);setActiveStage('learn');setTab('lesson');callEndpoint('getLessonStage',{lessonId:item.id}).then(data=>{if(!data.error)setStageData(data);}).catch(e=>setError(e.message));}
 function openMistake(item){const target=lessons.find(x=>x.id===item.lessonId);if(!target)return;const index=target.exercises.findIndex(x=>x.id===item.exerciseId);if(index<0)return;setLesson(target);setStep(index);setAnswer('');setFeedback(null);setActiveStage('practice');setTab('lesson');}
 async function submitStage(){if(offline||!lesson||!stageAnswer.trim()||!stageData)return;const question=stageData.assessmentExercises?.[testIndex];setBusy(true);try{const result=await callEndpoint('submitLessonStage',{lessonId:lesson.id,stage:activeStage,questionId:activeStage==='test'?question?.id:undefined,answer:stageAnswer});if(result.error){setError(result.error);return;}setStageFeedback(result);setError('');const rows=await callEndpoint('getMistakes');setMistakes(rows);if(result.mastery?.passed){const refreshed=await callEndpoint('getLessons',{level});setLessons(refreshed.lessons);const dash=await callEndpoint('getDashboard');setDashboard(dash);}}catch(e){setError(e.message);}finally{setBusy(false);}}
 function continueStage(){if(activeStage==='create'){setActiveStage('test');setTestIndex(0);}else if(activeStage==='test'){if(testIndex+1<(stageData?.assessmentExercises?.length||0))setTestIndex(testIndex+1);else setActiveStage('review');}setStageAnswer('');setStageFeedback(null);}
 async function submit(){if(offline||!exercise||!answer.trim())return;setBusy(true);try{const result=await callEndpoint('submitExercise',{exerciseId:exercise.id,answer});setFeedback(result);if(result.error)setError(result.error);else{setError('');const data=await Promise.all([callEndpoint('getDashboard'),callEndpoint('getMistakes')]);setDashboard(data[0]);setMistakes(data[1]);}}catch(e){setError(e.message);}finally{setBusy(false);}}
 function next(){if(step+1<lesson.exercises.length){setStep(step+1);setAnswer('');setFeedback(null);}else{setAnswer('');setFeedback(null);setActiveStage('create');}}
 async function save(){try{await callEndpoint('saveSettings',{language:lang,dailyGoal:goal});setError('');}catch(e){setError(e.message);}}
 if(loading)return <div className="loading"><div className="logo">L</div><p>{t.loading}</p></div>;
 return <div className={'app '+(rtl?'rtl':'')}>
  <header className="header"><BrandMark subtitle={t.dailyPractice}/><button className="avatar" aria-label={t.profile} onClick={()=>setTab('profile')}>{photoUrl?<img src={photoUrl} alt=""/>:displayName.slice(0,1).toUpperCase()}</button></header>
  {error&&<div className="notice">{error}</div>}
  <main>
   {tab==='onboarding'&&<section className="onboarding"><div className="onboarding-mark">L</div><small className="eyebrow">{t.firstSteps}</small><h1>{t.welcomeTitle}</h1><p className="muted">{t.welcomeDescription}</p><div className="onboarding-panel"><h2>{t.chooseStartingLevel}</h2><p>{t.levelChoiceHint}</p>{availableLevels.map(value=><button type="button" key={value} className={'level-choice '+(onboardingLevel===value?'selected':'')} onClick={()=>setOnboardingLevel(value)}><span className="level-choice-check">{onboardingLevel===value?'✓':''}</span><span className="grow"><b>{levelLabel(value)}</b><small>{value==='PRE-A1'?t.preA1Available:value==='A1'?t.a1Available:t.levelAvailable}</small></span></button>)}</div><div className="onboarding-note"><b>{t.placementTitle}</b><p>{t.placementDescription}</p></div><button className="primary" disabled={busy} onClick={finishOnboarding}>{busy?t.checking:t.startLearning} →</button></section>}
    {tab==='home'&&<section className="home-screen">
     <div className="home-welcome"><small>{lang==='fa'?'خوش آمدی':'WELCOME BACK'}</small><h1>{lang==='fa'?'امروز کمی انگلیسی یاد بگیریم':'Ready for a little English?'}</h1><p>{lang==='fa'?'هر روز یک قدم کوچک؛ همین کافی است.':'One small step every day is enough.'}</p></div>
     {dueReviewCount>0
       ? <button className="home-next-lesson home-review-hero" onClick={()=>firstDueMistake?openMistake(firstDueMistake):setTab('review')}>
          <span className="home-next-top"><small>{lang==='fa'?'اولویت امروز':'TODAY’S PRIORITY'}</small><b>{dueReviewCount} {lang==='fa'?'مرور':'reviews'}</b></span>
          <strong>{lang==='fa'?'دانسته‌هایت را محکم کن':'Strengthen what you have learned'}</strong>
          <span className="home-next-description">{lang==='fa'?'مرور کوتاهِ موارد سررسیدشده، قبل از درس تازه.':'A short review is ready before your next new lesson.'}</span>
          <span className="home-next-footer"><span>{lang==='fa'?'مرور هوشمند':'SMART REVIEW'}</span><span className="home-next-action">{t.startReview} →</span></span>
        </button>
       : nextLesson
       ? <button className="home-next-lesson" onClick={()=>openLesson(nextLesson)}>
          <span className="home-next-top"><small>{lang==='fa'?'ادامه مسیر یادگیری':'CONTINUE LEARNING'}</small><b>{levelLabel(level)}</b></span>
          <strong>{lang==='fa'?(nextLesson.titleFa||nextLesson.title):nextLesson.title}</strong>
          <span className="home-next-description">{lang==='fa'?(nextLesson.descriptionFa||nextLesson.description):nextLesson.description}</span>
          <span className="home-next-footer"><span>{lang==='fa'?'درس':'LESSON'} {nextLesson.order} · {nextLesson.duration} {t.mins}</span><span className="home-next-action">{lang==='fa'?'شروع درس':'Start lesson'} →</span></span>
        </button>
       : <div className="home-empty"><b>{t.noLessons}</b><button className="primary" onClick={()=>setTab('learn')}>{lang==='fa'?'دیدن مسیر یادگیری':'View learning path'}</button></div>}
     <div className="home-quick-stats">
       <div><span aria-hidden="true">🔥</span><b>{Number(dashboard&&dashboard.streak&&dashboard.streak.currentDays||0)}</b><small>{lang==='fa'?'روز متوالی':'day streak'}</small></div>
       <button type="button" onClick={()=>setTab('review')}><span aria-hidden="true">↻</span><b>{dueReviewCount}</b><small>{lang==='fa'?'مرور آماده':'reviews due'}</small></button>
     </div>
     {dueReviewCount>0&&<div className="plan-card home-review-plan">
       <small className="eyebrow">{t.todayPlan}</small>
       <h2>{t.reviewDue}</h2>
       <p>{t.reviewDueDescription.replace('{count}',String(dueReviewCount))}</p>
       {learningPlan&&learningPlan.focusErrorType&&<p className="plan-focus"><b>{t.focusArea}:</b> {learningPlan.focusErrorType.replaceAll('_',' ')}</p>}
       <button className="primary" onClick={()=>firstDueMistake?openMistake(firstDueMistake):setTab('review')}>{t.startReview} →</button>
     </div>}
     <div className="home-progress">
       <div className="home-progress-heading"><b>{lang==='fa'?'پیشرفت دوره':'COURSE PROGRESS'}</b><span>{completed.size} / {lessons.length}</span></div>
       <div className="home-progress-track"><span style={{width:(Math.min(100,(completed.size/Math.max(lessons.length,1))*100))+'%'}}/></div>
       <p>{lang==='fa'?'درس‌های تکمیل‌شده':'Lessons completed'}</p>
     </div>
     <div className="home-daily-goal"><span className="home-goal-icon">✦</span><span><b>{lang==='fa'?'هدف روزانه تو':'YOUR DAILY GOAL'}</b><small>{lang==='fa'?'روزانه '+goal+' دقیقه تمرین کن':'Practice '+goal+' minutes a day'}</small></span><button onClick={()=>setTab('profile')}>{lang==='fa'?'تنظیم':'Edit'}</button></div>
     <button className="home-path-link" onClick={()=>setTab('learn')}>{lang==='fa'?'مشاهده همه درس‌ها':'Explore all lessons'} <span>→</span></button>
    </section>}
   {tab==='learn'&&<LearningPath level={level} availableLevels={availableLevels} lessons={lessons} completed={completed} lang={lang} onChangeLevel={changeLevel} onOpenLesson={openLesson}/>}
   {tab==='lesson'&&lesson&&<section>
    <button className="back" onClick={()=>setTab('learn')}>← {t.back}</button>
    <LessonStageFlow lesson={lesson} lang={lang} rtl={rtl} activeStage={activeStage} onStageChange={(stage)=>{setActiveStage(stage);setStageAnswer('');setStageFeedback(null);}} createDraft={createDraft} onCreateDraft={setCreateDraft} stageData={stageData} stageAnswer={stageAnswer} onStageAnswer={setStageAnswer} stageFeedback={stageFeedback} onSubmitStage={submitStage} onContinueStage={continueStage} testIndex={testIndex} busy={busy}
     practice={<><SectionHeading title={t.practice} action={(step+1)+' / '+lesson.exercises.length}/>{exercise&&<div className="exercise"><div className="bar"><span style={{width:((step+1)/lesson.exercises.length*100)+'%'}}/></div><small className="eyebrow">{t.practiceStep} {step+1}</small><h3>{exercise.prompt}</h3>{exercise.instructionFa&&<p className="muted">{exercise.instructionFa}</p>}{exercise.words&&<div className="chips">{exercise.words.map((word,i)=><button key={i} onClick={()=>setAnswer(v=>v?(v+' '+word):word)}>{word}</button>)}<button className="clear" onClick={()=>setAnswer('')}>{t.clear}</button></div>}{exercise.options?<div className="options">{exercise.options.map(option=><button key={option.value} className={answer===option.value?'selected':''} onClick={()=>setAnswer(option.value)}>{option.label}</button>)}</div>:<input value={answer} onChange={e=>setAnswer(e.target.value)} placeholder={t.answer} onKeyDown={e=>e.key==='Enter'&&submit()}/>}{feedback&&<div className={'feedback '+(feedback.correct?'good':'bad')}><b>{feedback.correct?t.correct:t.wrong}</b><p>{feedback.feedback}</p>{feedback.correctAnswer&&<p>Correct answer: <strong>{feedback.correctAnswer}</strong></p>}{feedback.explanation&&<small>{feedback.explanation}</small>}{feedback.xpEarned>0&&<small>+{feedback.xpEarned} XP</small>}</div>}{feedback?<button className="primary" onClick={feedback.correct?next:()=>{setFeedback(null);setAnswer('');}}>{feedback.correct?t.next:t.retry} →</button>:answer.trim()&&<button className="primary" disabled={offline||busy} onClick={submit}>{busy?t.checking:t.check}</button>}</div>}</>}/>
   </section>}
   {tab==='review'&&<section><small className="eyebrow">{t.smartReview}</small><h1>{t.mistakes}</h1><p className="muted">{t.reviewDescription}</p>{mistakes.length?mistakes.map(item=><div className="mistake" key={item.id}><small>{item.errorType.replaceAll('_',' ')}</small><p>{item.prompt}</p><p>{lang==='fa'?'پاسخ شما:':'Your answer:'} <b>{item.userAnswer}</b></p><p>{t.correctAnswer} <b>{item.expectedAnswer}</b></p><em>{item.due?t.readyReview:t.scheduledReview}</em><button className="primary" onClick={()=>openMistake(item)}>{t.practiceAgain} →</button></div>):<div className="empty"><span>✓</span><b>{t.empty}</b></div>}</section>}
   {tab==='progress'&&<section><small className="eyebrow">{t.yourJourney}</small><h1>{t.progress}</h1><div className="progress-card"><b>{(dashboard&&dashboard.stats.completedLessons)||0}</b><span>{t.lessonsCompleted}</span><div className="bar"><span style={{width:Math.min(100,(((dashboard&&dashboard.stats.completedLessons)||0)/Math.max(lessons.length,1))*100)+'%'}}/></div></div><div className="stats"><StatCard icon="⚡" value={(dashboard&&dashboard.user.xpTotal)||0} label={t.xp}/><StatCard icon="🔥" value={(dashboard&&dashboard.streak.bestDays)||0} label={t.bestStreak}/><StatCard icon="✓" value={(dashboard&&dashboard.stats.completedLessons)||0} label={t.completed}/></div><SectionHeading title={t.recentXp}/>{(dashboard&&dashboard.recentXp||[]).map(x=><div className="example" key={x.id}><b>+{x.amount} XP</b><span>{x.reason.replaceAll('_',' ')}</span></div>)}</section>}
   {tab==='profile'&&<section><small className="eyebrow">{t.yourAccount}</small><h1>{t.profile}</h1><div className="profile"><div className="profile-avatar">{photoUrl?<img src={photoUrl} alt=""/>:displayName.slice(0,1)}</div><h2>{displayName} <span className="member-check" title="Learn English member" aria-label="Learn English member">✓</span></h2><p>{dashboard&&dashboard.user.username?'@'+dashboard.user.username:(user&&user.username?'@'+user.username:t.telegramLearner)}</p><span>{levelLabel(level)}</span></div><div className="settings"><h2>{t.settings}</h2><label>{t.level}<select value={level} onChange={e=>changeLevel(e.target.value)}>{availableLevels.map(x=><option key={x} value={x}>{levelLabel(x)}</option>)}</select></label><label>{t.goal}<select value={goal} onChange={e=>setGoal(Number(e.target.value))}>{[5,10,15,20,30,45,60].map(x=><option key={x} value={x}>{levelLabel(x)}</option>)}</select></label><label>{t.language}<select value={lang} onChange={e=>setLang(e.target.value)}><option value="en">English</option><option value="fa">فارسی</option></select></label><label>{lang==='fa'?'نمایش':'Appearance'}<select value={theme} onChange={e=>setTheme(e.target.value)}><option value="auto">{lang==='fa'?'خودکار':'System / Telegram'}</option><option value="light">{lang==='fa'?'روشن':'Light'}</option><option value="dark">{lang==='fa'?'تیره':'Dark'}</option></select></label><button className="primary" onClick={save}>{t.save}</button>{isOwnerAccount&&<button className="admin-entry" onClick={openOwnerDashboard}>{lang==='fa'?'داشبورد مالک':'Owner dashboard'} →</button>}</div></section>}
   {tab==='admin'&&ownerDashboard&&<OwnerDashboard data={ownerDashboard} lang={lang} onPeriodChange={changeOwnerPeriod} onBack={()=>setTab('profile')}/> }
  </main>
  {tab!=='lesson'&&tab!=='admin'&&<nav className="nav">{[['home','⌂',t.home],['learn','▤',t.learn],['review','↻',t.review],['progress','▥',t.progress],['profile','',t.profile]].map(([id,icon,label])=><button key={id} className={tab===id?'active':''} onClick={()=>setTab(id)}><span>{id==='profile'?<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.4"/><path d="M5.5 20c.5-3.5 2.7-5.3 6.5-5.3s6 1.8 6.5 5.3"/></svg>:icon}</span><small>{label}</small></button>)}</nav>}
 </div>;
}