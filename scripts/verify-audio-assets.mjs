import { readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
const manifest = JSON.parse(await readFile('.audio-build/manifest.json', 'utf8'));
const missing = [];
for (const item of manifest) {
  try {
    const file = join('public', 'audio', item.file);
    const info = await stat(file);
    const header = await readFile(file).then(buffer => buffer.subarray(0, 2));
    const validHeader = header.length === 2 && header[0] === 0xff && (header[1] & 0xe0) === 0xe0;
    if (info.size <= 100 || !validHeader) missing.push(item.file);
  } catch { missing.push(item.file); }
}
if (missing.length) {
  console.error('Missing or invalid Piper MP3 assets (' + missing.length + '/' + manifest.length + '):');
  for (const file of missing.slice(0, 30)) console.error(' - ' + file);
  process.exit(1);
}
console.log('Verified ' + manifest.length + ' Piper MP3 files in public/audio/.');
