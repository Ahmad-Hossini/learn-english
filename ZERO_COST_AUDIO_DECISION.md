# Zero-cost audio architecture decision

## Decision
Use local Piper TTS with the US English `en_US-kristin-medium` voice to generate pre-recorded WAV assets. The voice is trained from scratch using public-domain LibriVox recordings; its upstream model card is preserved under `docs/audio/`. The commonly used Lessac voice was avoided because its dataset licensing is less clear for a product that may become commercial.

## Runtime
- Speech is generated before release and stored under `public/audio/`.
- The Telegram Mini App plays static WAV files only; no TTS API, server inference, API key, or per-character charge is used.
- eSpeak NG and browser speech synthesis are not runtime fallbacks.
- Audio controls provide normal and 0.78× playback. Missing files show a clear error state.

## Generation
Run `npm run audio:generate` on a machine with Piper and the selected ONNX voice installed, or run the repository's **Piper audio generation** GitHub Actions workflow. The generator reads the canonical lesson and assessment catalogues and writes a manifest for every generated file.

See `scripts/README-piper-audio.md` for exact commands.
