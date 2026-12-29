# Piper TTS audio generation

The app plays pre-generated WAV files. Piper runs only during content production; no TTS API or runtime server inference is used.

## Selected voice
- Engine: Piper TTS (local neural VITS)
- Voice: `en_US-kristin-medium` (US English female, medium quality, 22.05 kHz)
- Training data: public-domain LibriVox recordings; attribution/model card is preserved in `docs/audio/`.
- Lessac was avoided because its dataset provenance/licensing is less clear for a product that may become commercial.

## Local generation
On a supported Linux/macOS machine:
```bash
python -m pip install piper-tts
mkdir -p models
python -m piper.download_voices en_US-kristin-medium --download-dir models
npm run audio:generate
```
Set `PIPER_MODEL` or `PIPER_BIN` if needed. Force regeneration with `npm run audio:generate -- --force`; alphabet-only with `npm run audio:alphabet`.

## Android / Termux
Piper's ONNX runtime is not consistently available for Android/Termux. Use the repository's **Piper audio generation** GitHub Actions workflow: it installs Piper on Ubuntu, downloads the selected voice, generates all files and commits the WAV assets to this branch.

## Coverage
The generator reads the canonical server-side lesson and assessment catalogues. It creates audio for lesson explanations, examples, vocabulary examples, guided-practice prompts and visible options, Create prompts, Test questions, all 26 letter names, all 26 alphabet example words, and alphabet listening prompts. Repeated phrases reuse one file. The manifest records phrase and voice. Existing WAV filename conventions are retained.

Run `npm run check`, `npm test` and `npm run build` after generation.
