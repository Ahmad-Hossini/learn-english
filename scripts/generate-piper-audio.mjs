import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { LESSONS } from '../tgcloud/lib/content.js';
import { getLessonStageData } from '../tgcloud/lib/assessment.js';
import { ALPHABET_LETTERS } from '../src/lib/alphabet.js';
import { audioFileName } from '../src/lib/audio.js';
const outputDir=join(process.cwd(),'public','audio');
const model=process.env.PIPER_MODEL||join(process.cwd(),'models','en_US-kristin-medium.onnx');
const executable=process.env.PIPER_BIN||'piper';
const voice=process.env.PIPER_VOICE||'en_US-kristin-medium';
const force=process.argv.includes('--force'), alphabetOnly=process.argv.includes('--alphabet-only');
const manifestPath=join(outputDir,'audio-manifest.json');
function addPhrase(map,text,fileName=audioFileName(text)){
 if(typeof text!=='string'||!text.trim())return;
 const phrase=text.trim().replace(/\s+/g,' '),existing=map.get(fileName);
 if(existing&&existing!==phrase)throw new Error(`Audio filename collision: "${existing}" and "${phrase}" -> ${fileName}`);
 map.set(fileName,phrase);
}
export function collectAudioPhrases(){
 const phrases=new Map();
 if(!alphabetOnly)for(const lesson of LESSONS){
  addPhrase(phrases,lesson.explanation);
  for(const item of lesson.examples||[])addPhrase(phrases,item.en);
  for(const item of lesson.vocabulary||[])addPhrase(phrases,item.example);
  for(const item of lesson.exercises||[]){addPhrase(phrases,item.prompt);for(const option of item.options||[])addPhrase(phrases,typeof option==='string'?option:option.label||option.value);}
  const stage=getLessonStageData(lesson.id);
  if(stage?.createTask)addPhrase(phrases,stage.createTask.prompt);
  for(const item of stage?.assessmentExercises||[])addPhrase(phrases,item.prompt);
 }
 for(const item of ALPHABET_LETTERS){
  addPhrase(phrases,item.letter,`alphabet-letter-${item.letter.toLowerCase()}.wav`);
  addPhrase(phrases,`${item.letter} is for ${item.word}.`,`${item.letter.toLowerCase()}-is-for-${item.word.replace(/[^a-z0-9]+/gi,'-').toLowerCase()}.wav`);
 }
 for(const prompt of ['Which letter starts the word APPLE?','Which word begins with the /b/ sound?','Which one is a vowel letter?','Choose the letter that starts the word FISH.'])addPhrase(phrases,prompt);
 return phrases;
}
const version=spawnSync(executable,['--help'],{encoding:'utf8'});
if(version.error||version.status!==0){console.error('Piper TTS is required. Install with: python -m pip install piper-tts');process.exit(1);}
try{if((await stat(model)).size<1024*1024)throw new Error();await stat(`${model}.json`);}catch{console.error(`Piper model/config missing: ${model} and ${model}.json`);process.exit(1);}
await mkdir(outputDir,{recursive:true});
const phrases=collectAudioPhrases();let previous={};
try{previous=JSON.parse(await readFile(manifestPath,'utf8'));}catch{}
const manifest={engine:'Piper TTS',voice,generatedAt:new Date().toISOString(),files:{}};
let generated=0,skipped=0;
for(const [fileName,phrase] of phrases){
 const output=join(outputDir,fileName),old=previous.files?.[fileName];
 if(!force&&old?.text===phrase&&old?.voice===voice){try{if((await stat(output)).size>44){manifest.files[fileName]=old;skipped++;continue;}}catch{}}
 const result=spawnSync(executable,['--model',model,'--output_file',output],{input:phrase,encoding:'utf8',maxBuffer:1024*1024});
 if(result.error||result.status!==0){console.error(result.stderr||result.error||`Piper failed: ${phrase}`);process.exit(1);}
 const bytes=await readFile(output);
 if(bytes.length<=44||bytes.toString('ascii',0,4)!=='RIFF'||bytes.toString('ascii',8,12)!=='WAVE'){console.error(`Invalid WAV: ${fileName}`);process.exit(1);}
 manifest.files[fileName]={text:phrase,voice};generated++;
}
await writeFile(manifestPath,JSON.stringify(manifest,null,2)+'\n');
console.log(`Piper audio ready. Generated ${generated}; reused ${skipped}; total ${phrases.size}; voice ${voice}.`);
