# A1 Text-to-Speech benchmark

This benchmark generates the same 15 phrases from the current A1 lesson catalogue with Google Cloud Text-to-Speech and/or Azure Speech. It writes MP3 files locally for a human listening comparison. It does not change lesson content or upload audio to production.

## Requirements

- Node.js 20 or newer.
- Google Cloud Text-to-Speech enabled and a short-lived OAuth access token, and/or an Azure Speech resource key and region.
- Do not commit credentials, access tokens, or generated MP3 files.

## Google Cloud

Authenticate with an account that has permission to use Text-to-Speech, then obtain a short-lived access token:

```bash
gcloud auth print-access-token
```

Set it in the current Termux shell:

```bash
export GOOGLE_TTS_ACCESS_TOKEN='PASTE_SHORT_LIVED_TOKEN_HERE'
```

The benchmark uses `en-US-Neural2-F` at a slightly slower speaking rate. Confirm the voice is available in your project and region/account before treating the run as successful.

Official docs:
- https://cloud.google.com/text-to-speech/docs/basics
- https://cloud.google.com/text-to-speech/docs/list-voices-and-types
- https://cloud.google.com/text-to-speech/pricing

## Azure Speech

Create an Azure Speech resource and copy its key and region. In the current shell:

```bash
export AZURE_SPEECH_KEY='PASTE_RESOURCE_KEY_HERE'
export AZURE_SPEECH_REGION='YOUR_RESOURCE_REGION'
```

The benchmark uses `en-US-JennyNeural` at a slightly slower rate.

Official docs:
- https://learn.microsoft.com/azure/ai-services/speech-service/
- https://learn.microsoft.com/azure/ai-services/speech-service/speech-synthesis-markup-voice
- https://azure.microsoft.com/pricing/details/speech/

## Run

From the repository root:

```bash
node scripts/tts-benchmark.mjs
```

Set either provider or both. If both are set, the script generates a matching pair for each phrase. Output is written to `.tmp/tts-benchmark/`; it is not part of the application bundle.

## Listening scorecard

Listen to each matching pair at approximately the same playback volume. Score each dimension from 1 (poor) to 5 (excellent):

| Dimension | What to listen for |
|---|---|
| Pronunciation | Are individual sounds and word endings clear? |
| Beginner clarity | Can an A1 learner distinguish every word? |
| Rhythm and stress | Does the voice emphasize the right syllables and words? |
| Naturalness | Does it sound reasonably human, not robotic? |
| Consistency | Is quality consistent across statements and questions? |

Do not choose a provider based only on one sentence. Ask at least two English-proficient reviewers to assess the samples if possible. Prefer the voice that is easiest for beginners to understand, even if another voice sounds more expressive.

## Important limitations

- The script generates test samples only. It does not add audio URLs to the lesson catalogue.
- Persian-script pronunciation guides are separate editorial content and must be reviewed by a fluent English/Persian reviewer.
- No audio should be published until reviewed for pronunciation, pacing, clipping, and alignment with the exact lesson text.
- Google and Azure credentials are supplied through environment variables and are never written into the repository.
