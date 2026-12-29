import { useRef, useState } from 'react';
import { audioUrl } from '../lib/audio.js';
export default function AudioButton({ text, label, src }) {
  const audioRef = useRef(null);
  const [status, setStatus] = useState('idle');
  const isFa = /[\u0600-\u06FF]/.test(String(label || ''));
  async function play(rate = 1) {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.error) audio.load();
    audio.playbackRate = rate;
    if (audio.ended) audio.currentTime = 0;
    setStatus('loading');
    try { await audio.play(); } catch { setStatus('error'); }
  }
  function togglePlayback() {
    const audio = audioRef.current;
    if (!audio) return;
    if (status === 'playing') audio.pause();
    else void play(1);
  }
  return <span className="audio-control">
    <audio ref={audioRef} src={src || audioUrl(text)} preload="none"
      onPlay={() => setStatus('playing')} onEnded={() => setStatus('idle')}
      onPause={() => setStatus(current => current === 'playing' ? 'idle' : current)}
      onError={() => setStatus('error')} />
    <button type="button" className="audio-button" onClick={togglePlayback}
      aria-label={status === 'error' ? (isFa ? 'فایل صوتی در دسترس نیست' : 'Audio unavailable') : label}
      title={status === 'error' ? (isFa ? 'فایل صوتی پیدا نشد؛ دوباره تلاش کن.' : 'Audio could not be loaded. Check your connection and retry.') : label}>
      <span className="audio-button-icon" aria-hidden="true">{status === 'playing' ? 'Ⅱ' : status === 'loading' ? '…' : status === 'error' ? '!' : '▶'}</span>
      <span>{status === 'error' ? (isFa ? 'صدا در دسترس نیست' : 'Audio unavailable') : status === 'loading' ? (isFa ? 'در حال بارگذاری' : 'Loading') : label}</span>
    </button>
    <button type="button" className="audio-slow-button" onClick={() => void play(0.78)}
      aria-label={isFa ? 'پخش آهسته' : 'Play slowly'} title={isFa ? 'پخش با سرعت کمتر' : 'Play at a slower speed'}>
      {isFa ? 'آهسته' : 'Slow'}
    </button>
  </span>;
}
