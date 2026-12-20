import { useMemo } from 'react';
import { StatCard } from './DisplayComponents.jsx';

const number = (value) => new Intl.NumberFormat().format(Number(value) || 0);
const shortDate = (value, lang) => new Intl.DateTimeFormat(lang === 'fa' ? 'fa-IR' : 'en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(new Date(value + 'T00:00:00Z'));

function LineChart({ series, lang }) {
  const width = 640, height = 190, pad = 24;
  const max = Math.max(1, ...series.flatMap((item) => item.values));
  const x = (index) => pad + (index * (width - pad * 2)) / Math.max(series[0]?.values.length - 1, 1);
  const y = (value) => height - pad - (value / max) * (height - pad * 2);
  const labels = [0, Math.floor((series[0]?.values.length || 1) / 2), Math.max(0, (series[0]?.values.length || 1) - 1)];
  return <div className="owner-chart-wrap">
    <svg className="owner-line-chart" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={lang === 'fa' ? 'نمودار رشد و فعالیت روزانه' : 'Daily learner growth and activity chart'}>
      {[0, .5, 1].map((fraction) => <line key={fraction} x1={pad} x2={width-pad} y1={pad + fraction*(height-pad*2)} y2={pad + fraction*(height-pad*2)} className="owner-grid-line"/>)}
      {series.map((item) => <polyline key={item.key} points={item.values.map((value,index)=>`${x(index)},${y(value)}`).join(' ')} className={`owner-line owner-line-${item.key}`} />)}
      {labels.map((index) => <text key={index} x={x(index)} y={height-3} textAnchor={index===0?'start':index===labels[2]?'end':'middle'} className="owner-axis-label">{series[0]?.dates[index] ? shortDate(series[0].dates[index],lang) : ''}</text>)}
    </svg>
    <div className="owner-legend">{series.map((item)=><span key={item.key}><i className={`owner-dot owner-line-${item.key}`}/>{item.label}</span>)}</div>
  </div>;
}

function CompletionBars({ rows, lang }) {
  const max = Math.max(1, ...rows.map((row) => row.completedLessons));
  const sampled = rows.filter((_, index) => index % Math.max(1, Math.ceil(rows.length / 14)) === 0);
  return <div className="owner-bars" role="img" aria-label={lang === 'fa' ? 'تکمیل روزانه درس‌ها' : 'Daily lesson completions'}>
    {sampled.map((row)=><div className="owner-bar-column" key={row.date} title={`${row.date}: ${row.completedLessons}`}>
      <span style={{height:`${Math.max(3,(row.completedLessons/max)*100)}%`}}/>
      <small>{shortDate(row.date,lang)}</small>
    </div>)}
  </div>;
}

export default function OwnerDashboard({ data, lang, onPeriodChange, onBack }) {
  const fa = lang === 'fa';
  const series = useMemo(() => [
    { key:'users', label:fa?'ثبت‌نام جدید':'New learners', dates:data.series.map(x=>x.date), values:data.series.map(x=>x.newUsers) },
    { key:'active', label:fa?'زبان‌آموز فعال':'Active learners', dates:data.series.map(x=>x.date), values:data.series.map(x=>x.activeLearners) },
  ], [data.series,fa]);
  return <section className="owner-dashboard">
    <div className="owner-heading">
      <div><small className="eyebrow">PRIVATE ANALYTICS</small><h1>{fa?'داشبورد مالک':'Owner dashboard'}</h1><p className="muted">{fa?'رشد و عملکرد واقعی پلتفرم آموزشی':'Growth and learning activity from platform data'}</p></div>
      <button className="owner-back" onClick={onBack}>{fa?'بازگشت':'Back'}</button>
    </div>
    <label className="owner-period"><span>{fa?'بازه زمانی':'Time range'}</span><select value={data.period} onChange={(event)=>onPeriodChange(event.target.value)}><option value="7d">{fa?'۷ روز':'7 days'}</option><option value="30d">{fa?'۳۰ روز':'30 days'}</option><option value="90d">{fa?'۹۰ روز':'90 days'}</option></select></label>
    <div className="owner-stats">
      <StatCard icon="◎" value={number(data.stats.totalUsers)} label={fa?'کل زبان‌آموزان':'Total learners'}/>
      <StatCard icon="↗" value={number(data.stats.newUsers)} label={fa?'ثبت‌نام جدید':'New learners'}/>
      <StatCard icon="◉" value={number(data.stats.activeLearners)} label={fa?'فعال در این بازه':'Active learners'}/>
      <StatCard icon="✓" value={number(data.stats.completedLessons)} label={fa?'درس‌های تکمیل‌شده':'Lessons completed'}/>
    </div>
    <article className="owner-panel">
      <div className="owner-panel-heading"><h2>{fa?'رشد و فعالیت کاربران':'Learner growth & activity'}</h2><span>{fa?'روزانه':'Daily'}</span></div>
      <LineChart series={series} lang={lang}/>
      <p className="owner-note">{fa?'کاربر فعال یعنی زبان‌آموزی که حداقل یک تمرین در بازه انتخاب‌شده ثبت کرده باشد.':'An active learner is a user with at least one recorded exercise attempt in the selected period.'}</p>
    </article>
    <article className="owner-panel">
      <div className="owner-panel-heading"><h2>{fa?'تکمیل روزانه درس‌ها':'Daily lesson completions'}</h2><span>{fa?'از زمان ثبت دقیق':'Tracked going forward'}</span></div>
      <CompletionBars rows={data.series} lang={lang}/>
      <p className="owner-note">{fa?'تاریخ تکمیل برای درس‌هایی که پیش از این به پایان رسیده‌اند در دیتابیس ثبت نشده؛ نمودار دقیق از زمان انتشار این نسخه شروع می‌شود.':'Historical completion timestamps were not stored. This chart becomes historically accurate from this release onward.'}</p>
    </article>
    <article className="owner-panel">
      <div className="owner-panel-heading"><h2>{fa?'آخرین زبان‌آموزان':'Recent learners'}</h2><span>{fa?'۱۰ نفر آخر':'Latest 10'}</span></div>
      {data.recentUsers.length ? data.recentUsers.map((item)=><div className="owner-learner" key={item.id}><div className="owner-learner-avatar">{(item.firstName||'L').slice(0,1).toUpperCase()}</div><div className="owner-learner-copy"><b>{item.firstName}</b><small>{item.username?'@'+item.username:(fa?'کاربر تلگرام':'Telegram learner')}</small></div><span className="owner-level">{item.level}</span></div>) : <p className="muted">{fa?'هنوز زبان‌آموزی ثبت نشده است.':'No learners yet.'}</p>}
    </article>
    <article className="owner-panel owner-total"><span>{fa?'کل تلاش‌های تمرینی':'All-time exercise attempts'}</span><b>{number(data.stats.totalAttempts)}</b></article>
  </section>;
}
