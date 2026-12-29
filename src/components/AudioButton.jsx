import { useRef, useState } from 'react';
import { audioUrl } from '../lib/audio.js';
import './AudioButton.css';
export default function AudioButton({ text, label, fileName }) {
  const audioRef = useRef(null);
  const [status, setStatus] = useState('idle');
  const fa = /گوش کن|پخش صوت|شنیدن|پخش نام|گوش بده/.test(label || '');
  async function play(rate = 1) {
    const audio = audioRef.current;
    if (!audio) return;
    if (status === 'playing' && rate === 1) { audio.pause(); return; }
    if (audio.ended) audio.currentTime = 0;
    audio.playbackRate = rate;
    setStatus('loading');
    try { await audio.play(); } catch { setStatus('missing'); }
  }
  return <span className="audio-control">
    <audio ref={audioRef} src={audioUrl(text, fileName)} preload="none"
      onPlay={() => setStatus('playing')} onEnded={() => setStatus('idle')}
      onPause={() => setStatus(current => current === 'playing' ? 'idle' : current)}
      onError={() => setStatus('missing')} />
    <button type="button" className="audio-button" onClick={() => play(1)}
      aria-label={status === 'missing' ? (fa ? 'فایل صوتی موجود نیست؛ دوباره تلاش کن' : 'Audio file unavailable; retry') : label}
      title={status === 'missing' ? (fa ? 'فایل صوتی پیدا نشد یا قابل پخش نیست.' : 'The audio file is missing or cannot be played.') : label}>
      <span className="audio-button-icon" aria-hidden="true">{status === 'playing' ? 'Ⅱ' : status === 'loading' ? '…' : status === 'missing' ? '!' : '▶'}</span>
      <span>{status === 'missing' ? (fa ? 'صدا در دسترس نیست' : 'Audio unavailable') : status === 'loading' ? (fa ? 'در حال بارگذاری' : 'Loading') : label}</span>
    </button>
    <button type="button" className="audio-slow-button" onClick={() => play(0.78)}
      aria-label={fa ? 'پخش آهسته' : 'Play slowly'} title={fa ? 'پخش با سرعت ۰٫۷۸ برابر' : 'Play at 0.78× speed'}>0.78×</button>
  </span>;
}
