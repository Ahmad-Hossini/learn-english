# Zero-Cost Audio Architecture Decision

Status: approved implementation decision for Learn English.

## Decision

Use **Piper TTS** locally with the **en_US-ljspeech-medium** voice. The voice is American English, single-speaker, medium quality, and 22,050 Hz. Its model card identifies the underlying LJ Speech dataset as public domain. Do not use paid TTS APIs, cloud speech generation, API keys, or per-character billing.

## Pipeline

1. English phrases are authored in the canonical server-side curriculum and alphabet content.
2. The Node manifest builder collects lesson titles, descriptions, outcomes, explanations, examples, vocabulary, exercise prompts/options, Create/Test prompts, and alphabet letter/word/practice audio.
3. Piper loads the voice model once and generates one MP3 file per unique phrase in public/audio/, then FFmpeg encodes it at 64 kbps mono.
4. The generator verifies each MP3 and removes obsolete files not present in the current manifest.
5. The generated MP3 files are committed with the curriculum update. The Telegram Mini App plays static assets; no TTS request is made at runtime.

Current verified asset baseline: 944 unique English phrases and 944 MP3 files (about 15.14 MB total at this revision).

## Product requirements

- Every core example and vocabulary phrase displays English, a prominent Persian translation, and an approximate Persian-script pronunciation guide.
- Every lesson stage that needs spoken input uses the shared local AudioButton.
- Normal and slower playback are available; replay starts from the beginning.
- Loading, playing, and unavailable/error states are visible and user-friendly.
- Persian pronunciation is explicitly approximate; the English audio remains the source of truth.
- Audio controls must not block lesson reading or exercise submission.
- Keep generated assets deterministic and reuse the same file for repeated phrases.
- New content must include a reviewed Persian translation and pronunciation guide, then have audio generated and verified before publication.

## Constraints and honest trade-offs

- Piper is a neural offline TTS engine; synthesis happens at maintenance/build time, not on learners' devices.
- The Piper model is downloaded separately and is not committed to the repository. FFmpeg is used only during generation to create compact MP3 files.
- MP3 keeps the stable phrase-based filenames while changing the extension from WAV to MP3. It is substantially smaller than WAV, improving mobile downloads.
- GitHub Actions minutes, repository storage, and Mini App hosting limits are separate from TTS API charges; the pipeline uses no paid TTS provider.
- The voice model and engine have separate licenses. Keep the LJSpeech model card and public-domain dataset reference with project records.
- Do not silently fall back to browser speech synthesis or a paid provider. If an audio file is missing, show a clear unavailable state.

## Commands

python -m pip install piper-tts
# Install FFmpeg with your package manager (Termux: pkg install ffmpeg)
mkdir -p .piper-voices
python -m piper_tts.download_voices en_US-ljspeech-medium --data-dir .piper-voices
npm run audio:generate

See scripts/README-piper-audio.md for setup, generation, verification, and publishing instructions.
