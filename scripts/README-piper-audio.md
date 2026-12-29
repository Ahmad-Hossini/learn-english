# Piper offline lesson audio

Learn English uses Piper TTS with the en_US-ljspeech-medium American English voice. Audio is generated locally or in GitHub Actions and served as compact static MP3 files. Learners do not run TTS on their phones and the app makes no paid TTS/API requests.

## One-time setup

Use Python 3.10–3.12 in a virtual environment where possible:

    python -m pip install --upgrade pip
    python -m pip install piper-tts
    # Install FFmpeg with your OS package manager (Termux: pkg install ffmpeg)
    mkdir -p .piper-voices
    python -m piper_tts.download_voices en_US-ljspeech-medium --data-dir .piper-voices

The ONNX voice model is approximately 63.6 MB. The model and its matching JSON config are downloaded separately and are not committed to this repository.

## Generate the complete audio library

    npm run audio:generate

The generator collects unique English lesson titles, descriptions, outcomes, explanations, examples, vocabulary, exercise prompts/options, Create/Test prompts, and all alphabet letter, word, and practice clips. Piper is loaded once. FFmpeg encodes the result as mono MP3 at 64 kbps / 22,050 Hz and writes it to public/audio/ with stable slug-based names. Every manifest entry is verified, and obsolete WAV/MP3 files are removed.

Useful commands:

    npm run audio:manifest
    npm run audio:verify
    npm run audio:alphabet

audio:alphabet is retained as a compatibility alias for the unified Piper generator.

## Voice and licensing

- Engine: Piper TTS (piper-tts Python package; GPL-3.0-or-later).
- Voice: en_US-ljspeech-medium, US English, one speaker, medium quality, 22,050 Hz.
- The Piper voice catalog is MIT-licensed. The LJSpeech model card identifies the underlying LJ Speech dataset as public domain. Keep the model card and attribution/source reference with project records.
- Model card: https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD
- Dataset: https://keithito.com/LJ-Speech-Dataset/

## GitHub Actions

The Piper audio generation workflow installs Piper and FFmpeg on Ubuntu, downloads the selected voice, regenerates the complete library, verifies every MP3, and commits the resulting assets back to the same source branch. This avoids requiring Piper or FFmpeg on the learner's Android phone. GitHub Actions minutes and repository storage remain subject to GitHub plan limits; there is no paid TTS provider.

## Notes

MP3 is used to reduce transfer and repository size compared with WAV. The player uses standard HTML audio playback. Missing files display an explicit audio-unavailable state; the app no longer silently falls back to browser speech synthesis. The player supports normal and slower playback, and replay starts from the beginning. Do not generate or commit new eSpeak NG audio.
