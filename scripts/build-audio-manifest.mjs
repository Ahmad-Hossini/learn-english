import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { LESSONS } from '../tgcloud/lib/content.js';
import { getLessonStageData } from '../tgcloud/lib/assessment.js';
import { ALPHABET_LETTERS } from '../src/lib/alphabet.js';
import { audioFileName } from '../src/lib/audio.js';
const phrases = new Map();
function add(value, preferredName) {
  if (typeof value !== 'string') return;
  const text = value.trim().replace(/\s+/g, ' ');
  if (!text || !/[A-Za-z]/.test(text) || /[\u0600-\u06FF]/.test(text)) return;
  const file = preferredName || audioFileName(text);
  const existing = phrases.get(file);
  const normalize = value => value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  if (existing && normalize(existing) !== normalize(text)) throw new Error('Audio filename collision: ' + file);
  if (!existing) phrases.set(file, text);
}
for (const lesson of LESSONS) {
  add(lesson.title); add(lesson.description); add(lesson.pattern); add(lesson.explanation);
  for (const example of lesson.examples || []) add(example.en);
  for (const item of lesson.vocabulary || []) { add(item.word); add(item.example); }
  for (const exercise of lesson.exercises || []) {
    add(exercise.prompt); add(exercise.explanation);
    for (const option of exercise.options || []) add(typeof option === 'string' ? option : option.label || option.value);
  }
  const stage = getLessonStageData(lesson.id);
  if (stage?.createTask?.prompt) add(stage.createTask.prompt);
  for (const question of stage?.assessmentExercises || []) {
    add(question.prompt);
    for (const option of question.options || []) add(option);
  }
}
for (const item of ALPHABET_LETTERS) {
  add(item.letter, 'alphabet-letter-' + item.letter.toLowerCase() + '.wav');
  add(item.word);
}
const manifest = [...phrases.entries()].map(([file, text]) => ({ file, text })).sort((a, b) => a.file.localeCompare(b.file));
const outputDir = join(process.cwd(), '.audio-build');
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log('Piper audio manifest ready: ' + manifest.length + ' unique English phrases.');
