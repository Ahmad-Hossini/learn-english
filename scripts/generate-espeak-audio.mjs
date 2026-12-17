import { mkdir, stat } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { LESSONS } from '../tgcloud/lib/content.js';
import { audioFileName } from '../src/lib/audio.js';

const outputDir = join(process.cwd(), 'public', 'audio');
const force = process.argv.includes('--force');
const voice = process.env.ESPEAK_VOICE || 'en-us';
const speed = process.env.ESPEAK_SPEED || '140';

const phrases = new Map();
for (const lesson of LESSONS) {
  for (const example of lesson.examples || []) {
    phrases.set(audioFileName(example.en), example.en);
  }
  for (const word of lesson.vocabulary || []) {
    phrases.set(audioFileName(word.example), word.example);
  }
}

const version = spawnSync('espeak-ng', ['--version'], { encoding: 'utf8' });
if (version.error || version.status !== 0) {
  console.error('eSpeak NG is required. Install it first: pkg install espeak-ng');
  process.exit(1);
}

await mkdir(outputDir, { recursive: true });
let generated = 0;
let skipped = 0;

for (const [fileName, phrase] of phrases) {
  const outputPath = join(outputDir, fileName);
  if (!force) {
    try {
      const existing = await stat(outputPath);
      if (existing.size > 44) {
        skipped += 1;
        continue;
      }
    } catch {
      // Generate missing files.
    }
  }

  const result = spawnSync('espeak-ng', [
    '-v', voice,
    '-s', String(speed),
    '-w', outputPath,
    phrase
  ], { stdio: 'inherit' });

  if (result.error || result.status !== 0) {
    console.error(`Failed to generate audio for: ${phrase}`);
    process.exit(1);
  }

  const generatedFile = await stat(outputPath);
  if (generatedFile.size <= 44) {
    console.error(`Generated audio is empty or invalid: ${fileName}`);
    process.exit(1);
  }
  generated += 1;
  console.log(`Generated: ${fileName}`);
}

console.log(`Audio generation complete. Generated: ${generated}; already present: ${skipped}; unique phrases: ${phrases.size}.`);
console.log('Audio files are local assets. Commit public/audio so Telegram users can play them.');
