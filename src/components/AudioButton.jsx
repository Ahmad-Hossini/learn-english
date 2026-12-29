import { useRef, useState } from 'react';
import { audioUrl } from '../lib/audio.js';

export default function AudioButton({ text, label }) {
  const audioRef = useRef(null);
  const [status, setStatus] = useState('idle');

  async function togglePlayback() {
    const audio = audioRef.current;
    if (!audio) return;
    if (status === 'playing') {
      audio.pause();
      return;
    }
    if (status === 'missing') audio.load();
    setStatus('loading');
    try { await audio.play(); }
    catch { setStatus('missing'); }
  }

  return (
    <span className="audio-control">
      <audio ref={audioRef} src={audioUrl(text)} preload="none"
        onPlay={() => setStatus('playing')}
        onEnded={() => setStatus('idle')}
        onPause={() => setStatus(current => current === 'playing' ? 'idle' : current)}
        onError={() => setStatus('missing')} />
      <button type="button" className="audio-button" onClick={togglePlayback}
        aria-label={status === 'missing' ? label + ': audio unavailable, retry' : label}
        title={status === 'missing' ? 'Audio could not be loaded. Tap to retry.' : label}>
        <span className="audio-button-icon" aria-hidden="true">{status === 'playing' ? 'Ⅱ' : status === 'loading' ? '…' : status === 'missing' ? '↻' : '▶'}</span>
        <span>{status === 'missing' ? (label === 'گوش کن' ? 'تلاش دوباره' : 'Retry audio') : status === 'loading' ? (label === 'گوش کن' ? 'در حال بارگذاری' : 'Loading') : label}</span>
      </button>
    </span>
  );
}
