import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getLessonImageSources } from '../src/lib/lessonImages.js';

const CURRENT_LESSON_VOCABULARY = [
  'drink','read','water','work','study','every day','coffee','live','like',
  'apple','book','cat','dog','egg','map','sit','pen','sun','hot','hello','hi',
  'good morning','good evening','thanks','goodbye','name','age','country','city',
  'student','I','you','he','she','we','they','it','bag','key','box','chair',
  'mother','father','brother','sister','phone','room','table','bed','kitchen',
  'men','ship','thin','stop','yesterday','visited','went','had','last night',
  'plan','tonight','help','please','travel','currently','outside','stay','prepare',
  'temporary','wider','comfortable','faster','crowded','expensive','quantity',
  'enough','a few','a little','fridge','obligation','advice','possible','must',
  'perhaps','condition','result','miss','arrive','join','experience','ever',
  'twice','recently','achievement','prefer','flexible','although','however',
  'evidence','cancelled','schedule','contact','instead','solution','intention',
  'arrangement','prediction','goal','improve','argue','admittedly','nevertheless',
  'justified','unlikely','alternative','outcome','regret','suppose','conduct',
  'survey','publish','suggest','revise','highlight','whereas','taken together',
  'factor','overall'
];

test('every current lesson vocabulary item resolves to a bundled image', () => {
  const missing = CURRENT_LESSON_VOCABULARY.filter((word) => !getLessonImageSources(word)[0]);
  assert.deepEqual(missing, [], `Missing lesson images for: ${missing.join(', ')}`);
});

test('every mapped lesson image exists and is a valid SVG document', () => {
  for (const word of CURRENT_LESSON_VOCABULARY) {
    const [url] = getLessonImageSources(word);
    const relativePath = url.replace(/^\\//, '');
    const svg = readFileSync(new URL(`../public/${relativePath}`, import.meta.url), 'utf8');
    assert.match(svg, /<svg[\\s>]/, `Invalid SVG for ${word}`);
  }
});

test('unknown words do not receive misleading unrelated pictures', () => {
  assert.deepEqual(getLessonImageSources('not-in-the-curriculum'), ['', '']);
});
