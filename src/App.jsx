import { useEffect, useMemo, useState } from 'react';
import { callEndpoint, telegramUser } from './lib/api.js';
import { getMessages, isRtlLanguage } from './lib/i18n.js';
import BrandMark from './components/BrandMark.jsx';
import { SectionHeading, StatCard } from './components/DisplayComponents.jsx';
import AudioButton from './components/AudioButton.jsx';

const demo=[{id:'demo-a1',level:'A1',order:1,title:'Build your first sentence',description:'Subject + Verb + Object',duration:5,pattern:'Subject + Verb + Object',explanation:'A simple English sentence starts with the subject, then the verb, then the object.',examples:[{en:'I drink water.',fa:'من آب می‌نوشم.'}],vocabulary:[{word:'drink',meaning:'نوشیدن',example:'I drink water.'}],exercises:[{id:'demo',type:'word_order',prompt:'Put the words in the correct order.',words:['water','I','drink']}]}];

export default function App(){
 const [lang,setLang]=useState('en'),[tab,setTab]=useState('home'),[dashboard,setDashboard]=useState(null);
 const [lessons,setLessons]=useState([]),[mistakes,setMistakes]=useState([]),[lesson,setLesson]=useState(null);
 const [step,setStep]=useState(0),[answer,setAnswer]=useState(''),[feedback,setFeedback]=useState(null);
 const [loading,setLoading]=useState(true),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const [level,setLevel]=useState('A1'),[goal,setGoal]=useState(10),[availableLevels,setAvailableLevels]=useState(['A1']),[offline,setOffline]=useState(false),[onboardingLevel,setOnboardingLevel]=useState('A1');
 const t=getMessages(lang),user=telegramUser(),rtl=isRtlLanguage(lang);
 const exercise=lesson&&lesson.exercises?lesson.exercises[step]:null;
 useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=rtl?'rtl':'ltr';},[lang,rtl]);
 const completed=useMemo(()=>new Set((dashboard&&dashboard.progress||[]).filter(x=>x.completed).map(x=>x.lessonId)),[dashboard]);
 async function refresh(){
  const api=window.Telegram&&window.Telegram.WebApp&&window.Telegram.WebApp.Serverless;
  if(!api||!api.call){setLessons(demo);setOffline(true);setLoading(false);setError(t.offline);return;}
  try{
   const dash=await callEndpoint('getDashboard');
   const currentLevel=dash.user.level||'A1';
   const results=await Promise.all([callEndpoint('getLessons',{level:currentLevel}),callEndpoint('getMistakes')]);
   setDashboard(dash);setLessons(results[0].lessons);setAvailableLevels(results[0].availableLevels||[currentLevel]);setMistakes(results[1]);setOffline(false);
   setLevel(results[0].level||currentLevel);setOnboardingLevel(results[0].level||currentLevel);setGoal(dash.user.dailyGoal||10);setLang(dash.user.language||'en');setError('');
   try{if(window.localStorage.getItem('learn-english:onboarding:v1')!=='complete')setTab('onboarding');}catch{setTab('onboarding');}
  }catch(e){setError(e.message);}finally{setLoading(false);}
 }
 useEffect(()=>{refresh();},[]);
 useEffect(()=>{
  const tg=window.Telegram&&window.Telegram.WebApp;
  const back=tg&&tg.BackButton;
  if(!back)return;
  const handleBack=()=>{if(tab==='onboarding')return;if(tab==='lesson')setTab('learn');else if(tab!=='home')setTab('home');else back.hide();};
  if(tab==='home')back.hide();else back.show();
  back.onClick(handleBack);
  return ()=>{back.offClick(handleBack);};
 },[tab]);
 useEffect(()=>{
  const tg=window.Telegram&&window.Telegram.WebApp;
  const main=tg&&tg.MainButton;
  if(!main)return;
  const handleMain=()=>submit();
  if(tab==='lesson'&&exercise&&!feedback&&!offline){
   main.setText(t.check);
   if(answer.trim()&&!busy)main.enable();else main.disable();
   main.show();
   main.onClick(handleMain);
  }else{main.hide();}
  return ()=>{main.offClick(handleMain);main.hide();};
 },[tab,exercise&&exercise.id,answer,feedback,busy,lang,offline]);
 const nextLesson=lessons.find(x=>!completed.has(x.id))||lessons[0];
 async function changeLevel(value){
  if(!availableLevels.includes(value)){setError(t.courseUnavailable.replace('{level}',value));return;}
  try{await callEndpoint('setLevel',{level:value});const result=await callEndpoint('getLessons',{level:value});setLessons(result.lessons);setLevel(result.level||value);setAvailableLevels(result.availableLevels||availableLevels);setLesson(null);setTab('learn');}
  catch(e){setError(e.message);}
 }
 async function finishOnboarding(){
  setBusy(true);
  try{
   await callEndpoint('setLevel',{level:onboardingLevel});
   const result=await callEndpoint('getLessons',{level:onboardingLevel});
   setLessons(result.lessons);setLevel(result.level||onboardingLevel);setAvailableLevels(result.availableLevels||availableLevels);
   try{window.localStorage.setItem('learn-english:onboarding:v1','complete');}catch{}
   setError('');setTab('learn');
  }catch(e){setError(e.message);}
  finally{setBusy(false);}
 }
 function openLesson(item){setLesson(item);setStep(0);setAnswer('');setFeedback(null);setTab('lesson');}
 function openMistake(item){
  const target=lessons.find(x=>x.id===item.lessonId);
  if(!target)return;
  const index=target.exercises.findIndex(x=>x.id===item.exerciseId);
  if(index<0)return;
  setLesson(target);setStep(index);setAnswer('');setFeedback(null);setTab('lesson');
 }
 async function submit(){
  if(offline||!exercise||!answer.trim())return;
  setBusy(true);
  try{const result=await callEndpoint('submitExercise',{exerciseId:exercise.id,answer});setFeedback(result);
   if(result.error)setError(result.error);else{setError('');const data=await Promise.all([callEndpoint('getDashboard'),callEndpoint('getMistakes')]);setDashboard(data[0]);setMistakes(data[1]);}
  }catch(e){setError(e.message);}finally{setBusy(false);}
 }
 function next(){
  if(step+1<lesson.exercises.length){setStep(step+1);setAnswer('');setFeedback(null);}
  else{setLesson(null);setTab('learn');refresh();}
 }
 async function save(){try{await callEndpoint('saveSettings',{language:lang,dailyGoal:goal});setError('');}catch(e){setError(e.message);}}
 if(loading)return <div className="loading"><div className="logo">L</div><p>{t.loading}</p></div>;
 return <div className={'app '+(rtl?'rtl':'')}>
  <header className="header"><BrandMark subtitle={t.dailyPractice}/><button className="avatar" onClick={()=>setTab('profile')}>{((dashboard&&dashboard.user.firstName)||(user&&user.first_name)||'L').slice(0,1).toUpperCase()}</button></header>
  {error&&<div className="notice">{error}</div>}
  <main>
   {tab==='onboarding'&&<section className="onboarding"><div className="onboarding-mark">L</div><small className="eyebrow">{t.firstSteps}</small><h1>{t.welcomeTitle}</h1><p className="muted">{t.welcomeDescription}</p><div className="onboarding-panel"><h2>{t.chooseStartingLevel}</h2><p>{t.levelChoiceHint}</p>{availableLevels.map(value=><button type="button" key={value} className={'level-choice '+(onboardingLevel===value?'selected':'')} onClick={()=>setOnboardingLevel(value)}><span className="level-choice-check">{onboardingLevel===value?'✓':''}</span><span className="grow"><b>{value}</b><small>{value==='A1'?t.a1Available:t.levelAvailable}</small></span></button>)}</div><div className="onboarding-note"><b>{t.placementTitle}</b><p>{t.placementDescription}</p></div><button className="primary" disabled={busy} onClick={finishOnboarding}>{busy?t.checking:t.startLearning} →</button></section>}
   {tab==='home'&&<section><div className="hero"><span>{t.today}</span><h1>{t.hello}</h1><p>{t.tagline}</p><i>✦</i></div>
    <div className="stats"><StatCard icon="⚡" value={(dashboard&&dashboard.user.xpTotal)||0} label={t.xp}/><StatCard icon="🔥" value={(dashboard&&dashboard.streak.currentDays)||0} label={t.streak}/><StatCard icon="↻" value={(dashboard&&dashboard.stats.openMistakes)||0} label={t.mistakes}/></div>
    <SectionHeading title={t.continue}/>{nextLesson?<button className="featured" onClick={()=>openLesson(nextLesson)}><span className="book">Aa</span><span className="grow"><small>{t.lesson} {nextLesson.order} · {nextLesson.duration} {t.mins}</small><b>{nextLesson.title}</b><em>{nextLesson.description}</em></span><i>→</i></button>:<p className="muted">{t.noLessons}</p>}
    <SectionHeading title={t.path} action={t.viewAll} onAction={()=>setTab('learn')}/>{lessons.map((item,i)=><button className="path" key={item.id} onClick={()=>openLesson(item)}><span className={'number '+(completed.has(item.id)?'done':'')}>{completed.has(item.id)?'✓':i+1}</span><span className="grow"><b>{item.title}</b><em>{item.duration} {t.mins} · {item.exercises.length} exercises</em></span><i>›</i></button>)}
   </section>}
   {tab==='learn'&&<section><small className="eyebrow">{t.yourCourse}</small><h1>{t.path}</h1><p className="muted">{t.courseDescription}</p><div className="level-row"><span>{t.level}</span><select value={level} onChange={e=>changeLevel(e.target.value)}>{availableLevels.map(x=><option key={x}>{x}</option>)}</select></div>{lessons.map((item,i)=><button className="course" key={item.id} onClick={()=>openLesson(item)}><span className="number">{completed.has(item.id)?'✓':i+1}</span><span className="grow"><small>{level} · {item.duration} {t.mins}</small><b>{item.title}</b><em>{item.description}</em></span><i>→</i></button>)}</section>}
   {tab==='lesson'&&lesson&&<section><button className="back" onClick={()=>setTab('learn')}>← {t.back}</button><small className="eyebrow">{level} · LESSON</small><h1>{lesson.title}</h1><p className="muted">{lesson.description}</p><div className="pattern"><small>{t.sentencePattern}</small><h2>{lesson.pattern}</h2><p>{lesson.explanation}</p></div><SectionHeading title={t.examples}/>{(lesson.examples||[]).map(x=><article className="example-card" key={x.en}><div className="example-copy"><b dir="ltr">{x.en}</b><span className="example-translation">{x.fa}</span>{x.pronunciationFa&&<small className="pronunciation-fa">{t.pronunciation}: {x.pronunciationFa}</small>}</div><AudioButton text={x.en} label={t.listen}/></article>)}<SectionHeading title={t.vocab}/><div className="vocab">{(lesson.vocabulary||[]).map(x=><div className="vocab-card" key={x.word}><b>{x.word}</b><span>{x.meaning}</span><small dir="ltr">{x.example}</small>{x.examplePronunciationFa&&<small className="pronunciation-fa">{t.pronunciation}: {x.examplePronunciationFa}</small>}<AudioButton text={x.example} label={t.listen}/></div>)}</div><SectionHeading title={t.practice} action={(step+1)+' / '+lesson.exercises.length}/>{exercise&&<div className="exercise"><div className="bar"><span style={{width:((step+1)/lesson.exercises.length*100)+'%'}}/></div><small className="eyebrow">{t.practiceStep} {step+1}</small><h3>{exercise.prompt}</h3>{exercise.instructionFa&&<p className="muted">{exercise.instructionFa}</p>}
    {exercise.words&&<div className="chips">{exercise.words.map((word,i)=><button key={i} onClick={()=>setAnswer(v=>v?(v+' '+word):word)}>{word}</button>)}<button className="clear" onClick={()=>setAnswer('')}>{t.clear}</button></div>}
    {exercise.options?<div className="options">{exercise.options.map(option=><button key={option.value} className={answer===option.value?'selected':''} onClick={()=>setAnswer(option.value)}>{option.label}</button>)}</div>:<input value={answer} onChange={e=>setAnswer(e.target.value)} placeholder={t.answer} onKeyDown={e=>e.key==='Enter'&&submit()}/>}
    {feedback&&<div className={'feedback '+(feedback.correct?'good':'bad')}><b>{feedback.correct?t.correct:t.wrong}</b><p>{feedback.feedback}</p>{feedback.correctAnswer&&<p>Correct answer: <strong>{feedback.correctAnswer}</strong></p>}{feedback.explanation&&<small>{feedback.explanation}</small>}{feedback.xpEarned>0&&<small>+{feedback.xpEarned} XP</small>}</div>}
    {!feedback?<button className="primary" disabled={offline||!answer.trim()||busy} onClick={submit}>{busy?t.checking:t.check}</button>:<button className="primary" onClick={feedback.correct?next:()=>{setFeedback(null);setAnswer('');}}>{feedback.correct?t.next:t.retry} →</button>}
   </div>}</section>}
   {tab==='review'&&<section><small className="eyebrow">{t.smartReview}</small><h1>{t.mistakes}</h1><p className="muted">{t.reviewDescription}</p>{mistakes.length?mistakes.map(item=><div className="mistake" key={item.id}><small>{item.errorType.replaceAll('_',' ')}</small><p>{item.prompt}</p><p>{lang==='fa'?'پاسخ شما:':'Your answer:'} <b>{item.userAnswer}</b></p><p>{t.correctAnswer} <b>{item.expectedAnswer}</b></p><em>{item.due?t.readyReview:t.scheduledReview}</em><button className="primary" onClick={()=>openMistake(item)}>{t.practiceAgain} →</button></div>):<div className="empty"><span>✓</span><b>{t.empty}</b></div>}</section>}
   {tab==='progress'&&<section><small className="eyebrow">{t.yourJourney}</small><h1>{t.progress}</h1><div className="progress-card"><b>{(dashboard&&dashboard.stats.completedLessons)||0}</b><span>{t.lessonsCompleted}</span><div className="bar"><span style={{width:Math.min(100,(((dashboard&&dashboard.stats.completedLessons)||0)/Math.max(lessons.length,1))*100)+'%'}}/></div></div><div className="stats"><StatCard icon="⚡" value={(dashboard&&dashboard.user.xpTotal)||0} label={t.xp}/><StatCard icon="🔥" value={(dashboard&&dashboard.streak.bestDays)||0} label={t.bestStreak}/><StatCard icon="✓" value={(dashboard&&dashboard.stats.completedLessons)||0} label={t.completed}/></div><SectionHeading title={t.recentXp}/>{(dashboard&&dashboard.recentXp||[]).map(x=><div className="example" key={x.id}><b>+{x.amount} XP</b><span>{x.reason.replaceAll('_',' ')}</span></div>)}</section>}
   {tab==='profile'&&<section><small className="eyebrow">{t.yourAccount}</small><h1>{t.profile}</h1><div className="profile"><div className="profile-avatar">{((dashboard&&dashboard.user.firstName)||(user&&user.first_name)||'L').slice(0,1)}</div><h2>{(dashboard&&dashboard.user.firstName)||(user&&user.first_name)||t.learner}</h2><p>{dashboard&&dashboard.user.username?'@'+dashboard.user.username:t.telegramLearner}</p><span>{level}</span></div><div className="settings"><h2>{t.settings}</h2><label>{t.level}<select value={level} onChange={e=>changeLevel(e.target.value)}>{availableLevels.map(x=><option key={x}>{x}</option>)}</select></label><label>{t.goal}<select value={goal} onChange={e=>setGoal(Number(e.target.value))}>{[5,10,15,20,30,45,60].map(x=><option key={x}>{x}</option>)}</select></label><label>{t.language}<select value={lang} onChange={e=>setLang(e.target.value)}><option value="en">English</option><option value="fa">فارسی</option></select></label><button className="primary" onClick={save}>{t.save}</button></div></section>}
  </main>
  {tab!=='lesson'&&<nav className="nav">{[['home','⌂',t.home],['learn','▤',t.learn],['review','↻',t.review],['progress','◔',t.progress],['profile','○',t.profile]].map(([id,icon,label])=><button key={id} className={tab===id?'active':''} onClick={()=>setTab(id)}><span>{icon}</span><small>{label}</small></button>)}</nav>}
 </div>;
}

