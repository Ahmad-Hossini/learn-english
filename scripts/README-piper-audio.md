# Piper offline lesson audio

Learn English uses Piper TTS with the en_US-lessac-medium American English voice. Audio is generated locally or in GitHub Actions and served as static WAV files. Learners do not run TTS on their phones and the app makes no paid TTS/API requests.

## One-time setup

Use Python 3.10–3.12 in a virtual environment where possible:

    python -m pip install --upgrade pip
    python -m pip install piper-tts
    mkdir -p .piper-voices
    python -m piper_tts.download_voices en_US-lessac-medium --data-dir .piper-voices

The ONNX voice model and its matching JSON config are separate downloads and are not committed to this repository.

## Generate the complete audio library

    npm run audio:generate

The generator collects unique English lesson titles, descriptions, explanations, examples, vocabulary, exercise prompts/options, Create/Test prompts, and all alphabet letter and word clips. Piper is loaded once, then the audio is written to public/audio/ with stable WAV names. Every manifest entry is verified after generation.

Useful commands:

    npm run audio:manifest
    npm run audio:verify
    npm run audio:alphabet

audio:alphabet is retained as a compatibility alias for the unified Piper generator.

## Voice and licensing

Engine: Piper TTS (piper-tts Python package; GPL-3.0-or-later).
Voice: en_US-lessac-medium (American English). The engine license and voice-model license are separate. Review the model card and comply with its redistribution/attribution terms before publishing generated clips. The model itself is not shipped in the app.

## GitHub Actions

The Piper audio generation workflow installs Piper on Ubuntu, downloads the selected voice, regenerates the complete library, verifies the files, and commits the resulting WAV files to the feature branch. This avoids requiring a local Piper installation on the Android phone. GitHub Actions minutes and repository storage remain subject to GitHub plan limits; there is no paid TTS provider.

## Notes

WAV is retained to preserve the existing /audio/*.wav URL convention and avoid adding an encoder dependency. Piper produces mono PCM WAV at the voice's native sample rate. Missing files display an explicit audio-unavailable state; the app no longer silently falls back to browser speech synthesis. The player supports normal and slower playback, and replay starts from the beginning. Do not generate or commit new eSpeak NG audio.
