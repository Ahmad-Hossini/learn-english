import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const samples = [
  { id: '01-a1-sentence-1', text: 'I drink water.' },
  { id: '02-a1-sentence-2', text: 'She reads books.' },
  { id: '03-a1-daily-1', text: 'I work every day.' },
  { id: '04-a1-daily-2', text: 'She works every day.' },
  { id: '05-a1-questions-1', text: 'I do not drink coffee.' },
  { id: '06-a1-questions-2', text: 'Does she work here?' },
  { id: '07-vocabulary-drink', text: 'I drink water.' },
  { id: '08-vocabulary-read', text: 'I read a book.' },
  { id: '09-vocabulary-water', text: 'We need water.' },
  { id: '10-vocabulary-work', text: 'They work here.' },
  { id: '11-vocabulary-study', text: 'He studies English.' },
  { id: '12-vocabulary-every-day', text: 'I practise every day.' },
  { id: '13-vocabulary-coffee', text: 'I drink coffee.' },
  { id: '14-vocabulary-live', text: 'Where do you live?' },
  { id: '15-vocabulary-like', text: 'Do you like music?' }
];

const outDir = join(process.cwd(), '.tmp', 'tts-benchmark');
const googleToken = process.env.GOOGLE_TTS_ACCESS_TOKEN;
const azureKey = process.env.AZURE_SPEECH_KEY;
const azureRegion = process.env.AZURE_SPEECH_REGION;

if (!googleToken && !azureKey) {
  console.error('Set GOOGLE_TTS_ACCESS_TOKEN and/or AZURE_SPEECH_KEY + AZURE_SPEECH_REGION.');
  process.exit(1);
}
if (azureKey && !azureRegion) {
  console.error('AZURE_SPEECH_REGION is required when AZURE_SPEECH_KEY is set.');
  process.exit(1);
}

await mkdir(outDir, { recursive: true });

async function saveGoogle(sample) {
  const response = await fetch('https://texttospeech.googleapis.com/v1/text:synthesize', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${googleToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      input: { text: sample.text },
      voice: { languageCode: 'en-US', name: 'en-US-Neural2-F' },
      audioConfig: { audioEncoding: 'MP3', speakingRate: 0.88 }
    })
  });
  const body = await response.json();
  if (!response.ok) throw new Error(`Google ${sample.id}: ${response.status} ${JSON.stringify(body)}`);
  await writeFile(join(outDir, `google-${sample.id}.mp3`), Buffer.from(body.audioContent, 'base64'));
}

async function saveAzure(sample) {
  const ssml = `<speak version="1.0" xml:lang="en-US"><voice name="en-US-JennyNeural"><prosody rate="-12%">${escapeXml(sample.text)}</prosody></voice></speak>`;
  const response = await fetch(`https://${azureRegion}.tts.speech.microsoft.com/cognitiveservices/v1`, {
    method: 'POST',
    headers: {
      'Ocp-Apim-Subscription-Key': azureKey,
      'Content-Type': 'application/ssml+xml',
      'X-Microsoft-OutputFormat': 'audio-16khz-128kbitrate-mono-mp3'
    },
    body: ssml
  });
  if (!response.ok) throw new Error(`Azure ${sample.id}: ${response.status} ${await response.text()}`);
  await writeFile(join(outDir, `azure-${sample.id}.mp3`), Buffer.from(await response.arrayBuffer()));
}

function escapeXml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
}

const providers = [];
if (googleToken) providers.push(['Google Cloud TTS', saveGoogle]);
if (azureKey) providers.push(['Azure Speech', saveAzure]);

for (const [provider, generate] of providers) {
  console.log(`Generating 15 samples with ${provider}...`);
  for (const sample of samples) {
    await generate(sample);
    console.log(`  ✓ ${sample.id}`);
  }
}

console.log(`Done. Audio files are in ${outDir}`);
console.log('Listen to matching google-/azure- files at the same volume and compare pronunciation, clarity, rhythm, and naturalness.');
