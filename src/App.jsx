import { useEffect, useMemo, useState } from 'react';
import { callEndpoint, telegramUser } from './lib/api.js';

const labels = {
 en:{home:'Home',learn:'Learn',review:'Review',progress:'Progress',profile:'Profile',hello:'Ready to learn?',today:'YOUR LEARNING TODAY',continue:'Continue learning',path:'Your learning path',xp:'Total XP',streak:'Day streak',mistakes:'To review',level:'Your level',settings:'Settings',goal:'Daily goal (minutes)',language:'App language',save:'Save settings',empty:'No mistakes to review. Great work!',back:'Back',examples:'Examples',vocab:'Words in context',practice:'Practice',answer:'Type your answer',loading:'Preparing your learning space…',offline:'Open this Mini App from Telegram to connect your account.',correct:'Correct!',wrong:'Not quite',next:'Next exercise',check:'Check answer',mins:'min'},
 fa:{home:'خانه',learn:'یادگیری',review:'مرور',progress:'پیشرفت',profile:'پروفایل',hello:'آماده یادگیری هستی؟',today:'یادگیری امروز',continue:'ادامه یادگیری',path:'مسیر یادگیری',xp:'امتیاز کل',streak:'روز متوالی',mistakes:'مرور اشتباهات',level:'سطح شما',settings:'تنظیمات',goal:'هدف روزانه (دقیقه)',language:'زبان برنامه',save:'ذخیره تنظیمات',empty:'اشتباهی برای مرور نداری. عالی است!',back:'بازگشت',examples:'مثال‌ها',vocab:'واژگان در جمله',practice:'تمرین',answer:'پاسخ خود را بنویس',loading:'در حال آماده‌سازی…',offline:'برای اتصال حساب، برنامه را از داخل تلگرام باز کن.',correct:'درست است!',wrong:'هنوز درست نیست',next:'تمرین بعدی',check:'بررسی پاسخ',mins:'دقیقه'}
};
const demo=[{id:'demo-a1',level:'A1',order:1,title:'Build your first sentence',description:'Subject + Verb + Object',duration:5,pattern:'Subject + Verb + Object',explanation:'A simple English sentence starts with the subject, then the verb, then the object.',examples:[{en:'I drink water.',fa:'من آب می‌نوشم.'}],vocabulary:[{word:'drink',meaning:'نوشیدن',example:'I drink water.'}],exercises:[{id:'demo',type:'word_order',prompt:'Put the words in the correct order.',words:['water','I','drink']}]}];

export default function App(){
 const [lang,setLang]=useState('en'),[tab,setTab]=useState('home'),[dashboard,setDashboard]=useState(null);
 const [lessons,setLessons]=useState([]),[mistakes,setMistakes]=useState([]),[lesson,setLesson]=useState(null);
 const [step,setStep]=useState(0),[answer,setAnswer]=useState(''),[feedback,setFeedback]=useState(null);
 const [loading,setLoading]=useState(true),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const [level,setLevel]=useState('A1'),[goal,setGoal]=useState(10),[availableLevels,setAvailableLevels]=useState(['A1']),[offline,setOffline]=useState(false);
 const t=labels[lang],user=telegramUser(),rtl=lang==='fa';
 const exercise=lesson&&lesson.exercises?lesson.exercises[step]:null;
 const completed=useMemo(()=>new Set((dashboard&&dashboard.progress||[]).filter(x=>x.completed).map(x=>x.lessonId)),[dashboard]);
 async function refresh(){
  const api=window.Telegram&&window.Telegram.WebApp&&window.Telegram.WebApp.Serverless;
  if(!api||!api.call){setLessons(demo);setOffline(true);setLoading(false);setError(t.offline);return;}
  try{
   const dash=await callEndpoint('getDashboard');
   const currentLevel=dash.user.level||'A1';
   const results=await Promise.all([callEndpoint('getLessons',{level:currentLevel}),callEndpoint('getMistakes')]);
   setDashboard(dash);setLessons(results[0].lessons);setAvailableLevels(results[0].availableLevels||[currentLevel]);setMistakes(results[1]);setOffline(false);
   setLevel(results[0].level||currentLevel);setGoal(dash.user.dailyGoal||10);setLang(dash.user.language||'en');setError('');
  }catch(e){setError(e.message);}finally{setLoading(false);}
 }
 useEffect(()=>{refresh();},[]);
 useEffect(()=>{
  const tg=window.Telegram&&window.Telegram.WebApp;
  const back=tg&&tg.BackButton;
  if(!back)return;
  const handleBack=()=>{if(tab==='lesson')setTab('learn');else if(tab!=='home')setTab('home');else back.hide();};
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
  if(!availableLevels.includes(value)){setError(`The ${value} course is not available yet. Choose a level with published lessons.`);return;}
  try{await callEndpoint('setLevel',{level:value});const result=await callEndpoint('getLessons',{level:value});setLessons(result.lessons);setLevel(result.level||value);setAvailableLevels(result.availableLevels||availableLevels);setLesson(null);setTab('learn');}
  catch(e){setError(e.message);}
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
  <header className="header"><div className="brand"><div className="logo">L</div><div><b>Learn English</b><small>{(dashboard&&dashboard.user.level)||level} · Daily practice</small></div></div><button className="avatar" onClick={()=>setTab('profile')}>{((dashboard&&dashboard.user.firstName)||(user&&user.first_name)||'L').slice(0,1).toUpperCase()}</button></header>
  {error&&<div className="notice">{error}</div>}
  <main>
   {tab==='home'&&<section><div className="hero"><span>{t.today}</span><h1>{t.hello}</h1><p>Small steps. Real progress.</p><i>✦</i></div>
    <div className="stats"><Stat icon="⚡" value={(dashboard&&dashboard.user.xpTotal)||0} label={t.xp}/><Stat icon="🔥" value={(dashboard&&dashboard.streak.currentDays)||0} label={t.streak}/><Stat icon="↻" value={(dashboard&&dashboard.stats.openMistakes)||0} label={t.mistakes}/></div>
    <Heading title={t.continue}/>{nextLesson?<button className="featured" onClick={()=>openLesson(nextLesson)}><span className="book">Aa</span><span className="grow"><small>LESSON {nextLesson.order} · {nextLesson.duration} {t.mins}</small><b>{nextLesson.title}</b><em>{nextLesson.description}</em></span><i>→</i></button>:<p className="muted">No lessons available.</p>}
    <Heading title={t.path} action="View all →" onAction={()=>setTab('learn')}/>{lessons.map((item,i)=><button className="path" key={item.id} onClick={()=>openLesson(item)}><span className={'number '+(completed.has(item.id)?'done':'')}>{completed.has(item.id)?'✓':i+1}</span><span className="grow"><b>{item.title}</b><em>{item.duration} {t.mins} · {item.exercises.length} exercises</em></span><i>›</i></button>)}
   </section>}
   {tab==='learn'&&<section><small className="eyebrow">YOUR COURSE</small><h1>{t.path}</h1><p className="muted">Build English one useful sentence at a time.</p><div className="level-row"><span>{t.level}</span><select value={level} onChange={e=>changeLevel(e.target.value)}>{availableLevels.map(x=><option key={x}>{x}</option>)}</select></div>{lessons.map((item,i)=><button className="course" key={item.id} onClick={()=>openLesson(item)}><span className="number">{completed.has(item.id)?'✓':i+1}</span><span className="grow"><small>{level} · {item.duration} {t.mins}</small><b>{item.title}</b><em>{item.description}</em></span><i>→</i></button>)}</section>}
   {tab==='lesson'&&lesson&&<section><button className="back" onClick={()=>setTab('learn')}>← {t.back}</button><small className="eyebrow">{level} · LESSON</small><h1>{lesson.title}</h1><p className="muted">{lesson.description}</p><div className="pattern"><small>SENTENCE PATTERN</small><h2>{lesson.pattern}</h2><p>{lesson.explanation}</p></div><Heading title={t.examples}/>{(lesson.examples||[]).map(x=><div className="example" key={x.en}><b>{x.en}</b><span>{x.fa}</span></div>)}<Heading title={t.vocab}/><div className="vocab">{(lesson.vocabulary||[]).map(x=><div key={x.word}><b>{x.word}</b><span>{x.meaning}</span><small>{x.example}</small></div>)}</div><Heading title={t.practice} action={(step+1)+' / '+lesson.exercises.length}/>{exercise&&<div className="exercise"><div className="bar"><span style={{width:((step+1)/lesson.exercises.length*100)+'%'}}/></div><small className="eyebrow">PRACTICE {step+1}</small><h3>{exercise.prompt}</h3>{exercise.instructionFa&&<p className="muted">{exercise.instructionFa}</p>}
    {exercise.words&&<div className="chips">{exercise.words.map((word,i)=><button key={i} onClick={()=>setAnswer(v=>v?(v+' '+word):word)}>{word}</button>)}<button className="clear" onClick={()=>setAnswer('')}>Clear</button></div>}
    {exercise.options?<div className="options">{exercise.options.map(option=><button key={option.value} className={answer===option.value?'selected':''} onClick={()=>setAnswer(option.value)}>{option.label}</button>)}</div>:<input value={answer} onChange={e=>setAnswer(e.target.value)} placeholder={t.answer} onKeyDown={e=>e.key==='Enter'&&submit()}/>}
    {feedback&&<div className={'feedback '+(feedback.correct?'good':'bad')}><b>{feedback.correct?t.correct:t.wrong}</b><p>{feedback.feedback}</p>{feedback.correctAnswer&&<p>Correct answer: <strong>{feedback.correctAnswer}</strong></p>}{feedback.explanation&&<small>{feedback.explanation}</small>}{feedback.xpEarned>0&&<small>+{feedback.xpEarned} XP</small>}</div>}
    {!feedback?<button className="primary" disabled={offline||!answer.trim()||busy} onClick={submit}>{busy?'Checking…':t.check}</button>:<button className="primary" onClick={feedback.correct?next:()=>{setFeedback(null);setAnswer('');}}>{feedback.correct?t.next:'Try again'} →</button>}
   </div>}</section>}
   {tab==='review'&&<section><small className="eyebrow">SMART REVIEW</small><h1>{t.mistakes}</h1><p className="muted">Review your errors and strengthen what you have learned.</p>{mistakes.length?mistakes.map(item=><div className="mistake" key={item.id}><small>{item.errorType.replaceAll('_',' ')}</small><p>{item.prompt}</p><p>Your answer: <b>{item.userAnswer}</b></p><p>Correct answer: <b>{item.expectedAnswer}</b></p><em>{item.due?'Ready to review':'Scheduled spaced review'}</em><button className="primary" onClick={()=>openMistake(item)}>Practice again →</button></div>):<div className="empty"><span>✓</span><b>{t.empty}</b></div>}</section>}
   {tab==='progress'&&<section><small className="eyebrow">YOUR JOURNEY</small><h1>{t.progress}</h1><div className="progress-card"><b>{(dashboard&&dashboard.stats.completedLessons)||0}</b><span>lessons completed</span><div className="bar"><span style={{width:Math.min(100,(((dashboard&&dashboard.stats.completedLessons)||0)/Math.max(lessons.length,1))*100)+'%'}}/></div></div><div className="stats"><Stat icon="⚡" value={(dashboard&&dashboard.user.xpTotal)||0} label={t.xp}/><Stat icon="🔥" value={(dashboard&&dashboard.streak.bestDays)||0} label="Best streak"/><Stat icon="✓" value={(dashboard&&dashboard.stats.completedLessons)||0} label="Completed"/></div><Heading title="Recent XP"/>{(dashboard&&dashboard.recentXp||[]).map(x=><div className="example" key={x.id}><b>+{x.amount} XP</b><span>{x.reason.replaceAll('_',' ')}</span></div>)}</section>}
   {tab==='profile'&&<section><small className="eyebrow">YOUR ACCOUNT</small><h1>{t.profile}</h1><div className="profile"><div className="profile-avatar">{((dashboard&&dashboard.user.firstName)||(user&&user.first_name)||'L').slice(0,1)}</div><h2>{(dashboard&&dashboard.user.firstName)||(user&&user.first_name)||'Learner'}</h2><p>{dashboard&&dashboard.user.username?'@'+dashboard.user.username:'Telegram learner'}</p><span>{level}</span></div><div className="settings"><h2>{t.settings}</h2><label>{t.level}<select value={level} onChange={e=>changeLevel(e.target.value)}>{availableLevels.map(x=><option key={x}>{x}</option>)}</select></label><label>{t.goal}<select value={goal} onChange={e=>setGoal(Number(e.target.value))}>{[5,10,15,20,30,45,60].map(x=><option key={x}>{x}</option>)}</select></label><label>{t.language}<select value={lang} onChange={e=>setLang(e.target.value)}><option value="en">English</option><option value="fa">فارسی</option></select></label><button className="primary" onClick={save}>{t.save}</button></div></section>}
  </main>
  {tab!=='lesson'&&<nav className="nav">{[['home','⌂',t.home],['learn','▤',t.learn],['review','↻',t.review],['progress','◔',t.progress],['profile','○',t.profile]].map(([id,icon,label])=><button key={id} className={tab===id?'active':''} onClick={()=>setTab(id)}><span>{icon}</span><small>{label}</small></button>)}</nav>}
 </div>;
}
function Stat({icon,value,label}){return <div className="stat"><span>{icon}</span><b>{value}</b><small>{label}</small></div>;}
function Heading({title,action,onAction}){return <div className="heading"><h2>{title}</h2>{action&&<button onClick={onAction}>{action}</button>}</div>;}
