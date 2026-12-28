import { useMemo, useState } from 'react';
import './AlphabetFoundation.css';

const LETTERS = [
 ['A','اِی','apple','سیب','🍎','/æ/'],['B','بی','book','کتاب','📘','/b/'],['C','سی','cat','گربه','🐱','/k/'],
 ['D','دی','dog','سگ','🐶','/d/'],['E','ای','egg','تخم‌مرغ','🥚','/ɛ/'],['F','اِف','fish','ماهی','🐟','/f/'],
 ['G','جی','goat','بز','🐐','/g/'],['H','اِیچ','hat','کلاه','🧢','/h/'],['I','آی','insect','حشره','🦋','/ɪ/'],
 ['J','جِی','juice','آب‌میوه','🧃','/dʒ/'],['K','کِی','kite','بادبادک','🪁','/k/'],['L','اِل','lion','شیر','🦁','/l/'],
 ['M','اِم','moon','ماه','🌙','/m/'],['N','اِن','nest','لانه','🪺','/n/'],['O','اُو','octopus','اختاپوس','🐙','/ɑː/'],
 ['P','پی','pizza','پیتزا','🍕','/p/'],['Q','کیو','queen','ملکه','👑','/kw/'],['R','آر','rabbit','خرگوش','🐰','/r/'],
 ['S','اِس','sun','خورشید','☀️','/s/'],['T','تی','tiger','ببر','🐯','/t/'],['U','یو','umbrella','چتر','☂️','/ʌ/'],
 ['V','وی','van','ون','🚐','/v/'],['W','دابِل‌یو','water','آب','💧','/w/'],['X','اِکس','box','جعبه','📦','/ks/'],
 ['Y','وای','yo-yo','یویو','🪀','/j/'],['Z','زِد','zebra','گورخر','🦓','/z/'],
].map(([letter,name,word,meaning,visual,sound])=>({letter,name,word,meaning,visual,sound,vowel:'AEIOU'.includes(letter)}));

function speak(text){
 if(typeof window==='undefined'||!window.speechSynthesis)return false;
 window.speechSynthesis.cancel();
 const utterance=new SpeechSynthesisUtterance(text);
 utterance.lang='en-US'; utterance.rate=.78;
 window.speechSynthesis.speak(utterance); return true;
}

export default function AlphabetFoundation({ stage='learn', fa=true }){
 const [selected,setSelected]=useState(LETTERS[0]);
 const [quizIndex,setQuizIndex]=useState(0);
 const [choice,setChoice]=useState('');
 const [checked,setChecked]=useState(false);
 const questions=useMemo(()=>[
  {q:'Which letter starts the word APPLE?',a:'A',opts:['A','E','P']},
  {q:'Which word begins with the /b/ sound?',a:'book',opts:['cat','book','sun']},
  {q:'Which one is a vowel letter?',a:'O',opts:['T','O','M']},
  {q:'Choose the letter that starts the word FISH.',a:'F',opts:['V','F','S']},
 ],[]);
 const question=questions[quizIndex%questions.length];
 const play=(text)=>{if(!speak(text))window.alert(fa?'مرورگر این دستگاه پخش گفتار را پشتیبانی نمی‌کند.':'Speech playback is not supported on this device.');};

 return <section className="alphabet-foundation" dir={fa?'rtl':'ltr'}>
  <header className="alphabet-intro">
   <div className="alphabet-kicker">{fa?'اولین قدم تو در انگلیسی':'YOUR FIRST STEP IN ENGLISH'}</div>
   <h2>{fa?'با ۲۶ حرف انگلیسی آشنا شو':'Meet the 26 English letters'}</h2>
   <p>{fa?'هر حرف را ببین، نامش را بشنو و با یک تصویر و کلمه به خاطر بسپار.':'See each letter, hear its name, and connect it to a picture and a word.'}</p>
   <div className="alphabet-count"><span>26</span><span>{fa?'حرف برای یادگیری':'letters to explore'}</span><span className="alphabet-vowel-count">5 {fa?'حرف صدادار':'vowels'}</span></div>
  </header>

  {stage==='learn'&&<>
   <div className="alphabet-selected">
    <div className="alphabet-big-letter">{selected.letter}<small>{selected.letter.toLowerCase()}</small></div>
    <div className="alphabet-selected-info">
     <span className="alphabet-chip">{selected.vowel?(fa?'حرف صدادار':'VOWEL'):(fa?'حرف بی‌صدا':'CONSONANT')}</span>
     <h3>{selected.word} <small>({selected.meaning})</small></h3>
     <p>{fa?'نام حرف:':'Letter name:'} <b>{selected.name}</b></p>
     <p>{fa?'صدای آغازین این کلمه:':'First sound in this word:'} <b dir="ltr">{selected.sound}</b></p>
     <button type="button" className="alphabet-play" onClick={()=>play(selected.letter)}>▶ {fa?'شنیدن نام حرف':'Hear letter name'}</button>
     <button type="button" className="alphabet-play secondary" onClick={()=>play(selected.word)}>▶ {fa?'شنیدن کلمه نمونه':'Hear example word'}</button>
    </div>
    <div className="alphabet-picture" aria-label={selected.meaning}>{selected.visual}</div>
   </div>
   <p className="alphabet-hint">{fa?'یک حرف را انتخاب کن تا شکل بزرگ، نام، صدای نمونه و تصویر آن را ببینی.':'Select a letter to explore its name, example sound, and picture.'}</p>
   <div className="alphabet-grid" aria-label={fa?'همه حروف الفبا':'Alphabet letters'}>
    {LETTERS.map(item=><button type="button" key={item.letter} className={'alphabet-tile'+(selected.letter===item.letter?' active':'')+(item.vowel?' vowel':'')} onClick={()=>setSelected(item)} aria-pressed={selected.letter===item.letter}>
      <b>{item.letter}</b><small>{item.letter.toLowerCase()}</small><span>{item.visual}</span>
    </button>)}
   </div>
   <div className="alphabet-note"><b>{fa?'نکته مهم':'Important'}</b><p>{fa?'نام حرف با صدای آن در کلمه یکی نیست. مثلاً نام حرف A با صدای آن در apple فرق دارد. فعلاً نام حروف و صدای آغازین نمونه‌ها را یاد می‌گیریم؛ صداهای گوناگون هر حرف در درس‌های بعدی آموزش داده می‌شود.':'A letter name is not always the same as its sound in a word. For now, learn the letter names and the first sound in each example. More spelling sounds come in later lessons.'}</p></div>
  </>}

  {stage==='examples'&&<div className="alphabet-picture-grid">
   {LETTERS.map(item=><button type="button" className="alphabet-picture-card" key={item.letter} onClick={()=>{setSelected(item);play(item.word);}}>
    <span>{item.visual}</span><b>{item.letter} · {item.word}</b><small>{item.meaning} · {item.sound}</small>
   </button>)}
  </div>}

  {stage==='listen'&&<div className="alphabet-listen">
   <h3>{fa?'گوش کن و تشخیص بده':'Listen and identify'}</h3>
   <p>{fa?'نام هر حرف را پخش کن، سپس همان حرف را در جدول پیدا کن.':'Play a letter name, then find that letter in the grid.'}</p>
   <div className="alphabet-listen-current"><strong>{selected.letter}</strong><button type="button" className="alphabet-play" onClick={()=>play(selected.letter)}>▶ {fa?'پخش نام حرف':'Play letter name'}</button></div>
   <div className="alphabet-grid compact">{LETTERS.map(item=><button type="button" key={item.letter} className={'alphabet-tile'+(selected.letter===item.letter?' active':'')} onClick={()=>setSelected(item)}><b>{item.letter}</b></button>)}</div>
   <p className="alphabet-hint">{fa?'پس از شنیدن، روی حرف درست بزن. برای تمرین بیشتر چند بار پخش کن.':'After listening, tap the matching letter. Replay as often as you need.'}</p>
  </div>}

  {stage==='practice'&&<div className="alphabet-quiz">
   <div className="alphabet-quiz-top"><span>{fa?'تمرین تشخیص':'IDENTIFY THE LETTER'}</span><b>{quizIndex+1} / {questions.length}</b></div>
   <h3>{fa?['کدام حرف اول کلمه APPLE است؟','کدام کلمه با صدای /b/ شروع می‌شود؟','کدام گزینه حرف صدادار است؟','کدام حرف اول کلمه FISH است؟'][quizIndex%4]:question.q}</h3>
   <div className="alphabet-options">{question.opts.map(option=><button type="button" key={option} className={choice===option?'chosen':''} onClick={()=>{setChoice(option);setChecked(false);}}>{option}</button>)}</div>
   {checked&&<p className={choice===question.a?'alphabet-correct':'alphabet-wrong'}>{choice===question.a?(fa?'آفرین! پاسخ درست است.':'Correct! Well done.'):(fa?'هنوز درست نیست؛ دوباره تلاش کن.':'Not quite. Try again.')}</p>}
   <div className="alphabet-quiz-actions">{checked&&choice===question.a?<button type="button" className="alphabet-play" onClick={()=>{setQuizIndex(v=>v+1);setChoice('');setChecked(false);}}>{fa?'سؤال بعدی':'Next question'} →</button>:<button type="button" className="alphabet-play" disabled={!choice} onClick={()=>setChecked(true)}>{fa?'بررسی پاسخ':'Check answer'}</button>}</div>
  </div>}
 </section>;
}
