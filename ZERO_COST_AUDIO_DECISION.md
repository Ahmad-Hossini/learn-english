# Zero-Cost Audio Architecture Decision

Status: approved product decision for Learn English.

## Decision

Use **eSpeak NG locally** as the first audio engine. Do not use paid TTS APIs, cloud speech generation, API keys, or per-character billing for the published curriculum.

## Pipeline

1. English phrases are authored in `tgcloud/lib/content.js`.
2. `npm run audio:generate` runs eSpeak NG on the developer's machine.
3. One WAV file is generated per unique phrase in `public/audio/`.
4. The generated WAV files are committed with the curriculum update.
5. The Telegram Mini App plays the static files; no TTS request is made at runtime.

## Product requirements

- Every core example and vocabulary phrase displays English, a prominent Persian translation, and an approximate Persian-script pronunciation guide.
- Every core example and vocabulary phrase has a play control.
- Persian pronunciation is explicitly approximate; the English audio remains the source of truth.
- Audio controls must not block lesson reading or exercise submission.
- Keep generated assets deterministic and reuse the same file for repeated phrases.
- New content must include a reviewed Persian translation and pronunciation guide, then have audio generated before publication.

## Constraints and honest trade-offs

- eSpeak NG is fully offline and free, but its voice is synthetic and less natural than a human recording or commercial neural TTS.
- WAV files are larger than compressed MP3 files. Keep the first A1 set small and check repository size as the curriculum grows.
- Generation is a maintainer/build-time task. Telegram users do not need eSpeak installed.
- Hosting and Mini App platform limits are separate from audio generation; this decision removes paid TTS/API costs, not every possible hosting or platform cost.
- Do not silently fall back to a paid provider. If an audio file is missing, show a clear unavailable state.

## Commands

```bash
pkg install espeak-ng
npm run audio:generate
```

See `scripts/README-espeak-audio.md` for publishing generated files.
