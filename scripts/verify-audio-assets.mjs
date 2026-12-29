import { readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
const manifest = JSON.parse(await readFile('.audio-build/manifest.json', 'utf8'));
const missing = [];
for (const item of manifest) {
  try {
    const info = await stat(join('public', 'audio', item.file));
    if (info.size <= 44) missing.push(item.file);
  } catch { missing.push(item.file); }
}
if (missing.length) {
  console.error('Missing or invalid Piper assets (' + missing.length + '/' + manifest.length + '):');
  for (const file of missing.slice(0, 30)) console.error(' - ' + file);
  process.exit(1);
}
console.log('Verified ' + manifest.length + ' Piper WAV files in public/audio/.');
