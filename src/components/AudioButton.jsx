import { useRef, useState } from 'react';
import { audioUrl } from '../lib/audio.js';

export default function AudioButton({ text, label }) {
  const audioRef = useRef(null);
  const utteranceRef = useRef(null);
  const [status, setStatus] = useState('idle');

  function stopSpeech() {
    if (typeof window !== 'undefined' && window.speechSynthesis) window.speechSynthesis.cancel();
    utteranceRef.current = null;
  }

  function speakText() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text) {
      setStatus('unavailable');
      return;
    }
    stopSpeech();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.88;
    utterance.pitch = 1;
    utterance.onstart = () => setStatus('playing');
    utterance.onend = () => setStatus('idle');
    utterance.onerror = () => setStatus('unavailable');
    utteranceRef.current = utterance;
    setStatus('loading');
    window.speechSynthesis.speak(utterance);
  }

  async function togglePlayback() {
    const audio = audioRef.current;
    if (status === 'playing') {
      if (audio && !audio.paused) audio.pause();
      else stopSpeech();
      setStatus('idle');
      return;
    }
    if (status === 'loading') return;
    if (audio) {
      setStatus('loading');
      try { await audio.play(); return; }
      catch { /* Missing lesson WAV files fall back to browser speech. */ }
    }
    speakText();
  }

  return (
    <span className="audio-control">
      <audio ref={audioRef} src={audioUrl(text)} preload="none"
        onPlay={() => setStatus('playing')}
        onEnded={() => setStatus('idle')}
        onPause={() => setStatus(current => current === 'playing' ? 'idle' : current)}
        onError={() => { if (status === 'loading') speakText(); }} />
      <button type="button" className="audio-button" onClick={togglePlayback}
        aria-label={status === 'unavailable' ? label + ': audio unavailable' : label}
        title={status === 'unavailable' ? 'Audio is not supported in this browser.' : label}>
        <span className="audio-button-icon" aria-hidden="true">{status === 'playing' ? 'Ⅱ' : status === 'loading' ? '…' : status === 'unavailable' ? '!' : '▶'}</span>
        <span>{status === 'unavailable' ? (label === 'گوش کن' ? 'صدا در دسترس نیست' : 'Audio unavailable') : status === 'loading' ? (label === 'گوش کن' ? 'در حال بارگذاری' : 'Loading') : label}</span>
      </button>
    </span>
  );
}
