import { mkdir, stat } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

const outputDir = join(process.cwd(), 'public', 'audio');
const force = process.argv.includes('--force');
const voice = process.env.ESPEAK_VOICE || 'en-us';
const speed = process.env.ESPEAK_SPEED || '135';

const version = spawnSync('espeak-ng', ['--version'], { encoding: 'utf8' });
const command = version.status === 0 ? 'espeak-ng' : 'espeak';
const available = command === 'espeak' ? spawnSync('espeak', ['--version'], { encoding: 'utf8' }) : version;
if (available.error || available.status !== 0) {
  console.error('Install eSpeak NG first: pkg install espeak-ng');
  process.exit(1);
}

await mkdir(outputDir, { recursive: true });
let generated = 0;
let skipped = 0;
for (const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') {
  const fileName = `alphabet-letter-${letter.toLowerCase()}.wav`;
  const outputPath = join(outputDir, fileName);
  if (!force) {
    try {
      if ((await stat(outputPath)).size > 44) { skipped += 1; continue; }
    } catch { /* Generate missing audio. */ }
  }
  const result = spawnSync(command, ['-v', voice, '-s', String(speed), '-w', outputPath, letter], { stdio: 'inherit' });
  if (result.error || result.status !== 0 || (await stat(outputPath)).size <= 44) {
    console.error(`Failed to generate isolated audio for letter ${letter}`);
    process.exit(1);
  }
  generated += 1;
  console.log(`Generated ${fileName}`);
}
console.log(`Alphabet audio ready. Generated: ${generated}; existing: ${skipped}; total: 26 individual letter clips.`);
