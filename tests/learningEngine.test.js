import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateAnswer, reviewInterval, classifyError } from '../tgcloud/lib/learningEngine.js';

test('accepts normalized case and punctuation',()=>{assert.equal(evaluateAnswer({type:'translate',acceptedAnswers:['I drink water.']},'i DRINK water').correct,true);});
test('identifies word order errors',()=>{const r=evaluateAnswer({type:'word_order',acceptedAnswers:['I drink water.']},'water I drink');assert.equal(r.correct,false);assert.equal(r.errorType,'word_order');});
test('spaced review intervals increase and cap at 30 days',()=>{assert.equal(reviewInterval(1),86400);assert.equal(reviewInterval(2),259200);assert.equal(reviewInterval(99),2592000);});
test('classifies empty answers',()=>{assert.equal(classifyError('','I read books.',{type:'translate'}),'empty_answer');});
