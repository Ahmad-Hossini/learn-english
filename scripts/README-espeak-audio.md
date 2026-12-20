# Zero-cost lesson audio with eSpeak NG

This project uses **eSpeak NG locally** to create WAV files. No cloud TTS account, API key, subscription, or paid audio request is used.

## Generate the current published curriculum audio

From the repository root in Termux:

```bash
pkg install espeak-ng
npm run audio:generate
```

The generator reads the canonical server-side lesson catalogue and creates one WAV file per unique example/vocabulary phrase in `public/audio/`. Repeated phrases share the same file. Existing valid files are skipped.

Optional regeneration:

```bash
ESPEAK_VOICE=en-us ESPEAK_SPEED=140 npm run audio:generate -- --force
```

## Publish the generated files

The generator creates audio locally. The Mini App can only serve those files to Telegram users after they are committed and pushed:

```bash
git status --short
git add public/audio
git commit -m "Add generated A1 lesson audio"
git push origin feat/premium-learning-experience
```

Then run the normal project checks:

```bash
npm run check
npm test
npm run build
```

## Important

- WAV is used because eSpeak NG can generate it directly without an MP3 encoder or extra dependency.
- Audio is pre-generated; the app does not run eSpeak on a learner's phone or make network calls to a TTS provider.
- The English audio is authoritative. Persian-script pronunciation guides are approximate learning aids and should be reviewed.
- To add audio for new curriculum content, add the phrase to `tgcloud/lib/content.js` and run the generator again.
- Do not commit API keys or temporary benchmark output from the old cloud-provider experiment.
