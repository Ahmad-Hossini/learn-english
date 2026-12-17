import { useRef, useState } from 'react';
import { audioUrl } from '../lib/audio.js';

export default function AudioButton({ text, label }) {
  const audioRef = useRef(null);
  const [status, setStatus] = useState('idle');

  async function togglePlayback() {
    const audio = audioRef.current;
    if (!audio || status === 'missing' || status === 'loading') return;
    if (status === 'playing') {
      audio.pause();
      setStatus('idle');
      return;
    }
    setStatus('loading');
    audio.currentTime = 0;
    try {
      await audio.play();
      setStatus('playing');
    } catch {
      setStatus('missing');
    }
  }

  return (
    <span className="audio-control">
      <audio
        ref={audioRef}
        src={audioUrl(text)}
        preload="none"
        onEnded={() => setStatus('idle')}
        onPause={() => setStatus(current => current === 'playing' ? 'idle' : current)}
        onError={() => setStatus('missing')}
      />
      <button
        type="button"
        className="audio-button"
        onClick={togglePlayback}
        disabled={status === 'loading' || status === 'missing'}
        aria-label={status === 'missing' ? `${label}: audio file not installed` : label}
        title={status === 'missing' ? 'Run npm run audio:generate and add public/audio files' : label}
      >
        <span className="audio-button-icon" aria-hidden="true">
          {status === 'playing' ? 'Ⅱ' : status === 'loading' ? '…' : status === 'missing' ? '!' : '▶'}
        </span>
        <span>{status === 'missing' ? '—' : label}</span>
      </button>
    </span>
  );
}
