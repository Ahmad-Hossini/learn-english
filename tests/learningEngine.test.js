import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateAnswer, reviewInterval, classifyError, getUtcDayKey,
  getPreviousUtcDayKey, calculateXpBaseline, calculateXpTotal,
} from '../tgcloud/lib/learningEngine.js';

test('accepts normalized case and punctuation',()=>{assert.equal(evaluateAnswer({type:'translate',acceptedAnswers:['I drink water.']},'i DRINK water').correct,true);});
test('identifies word order errors',()=>{const r=evaluateAnswer({type:'word_order',acceptedAnswers:['I drink water.']},'water I drink');assert.equal(r.correct,false);assert.equal(r.errorType,'word_order');});
test('spaced review intervals increase and cap at 30 days',()=>{assert.equal(reviewInterval(1),86400);assert.equal(reviewInterval(2),259200);assert.equal(reviewInterval(99),2592000);});
test('classifies empty answers',()=>{assert.equal(classifyError('','I read books.',{type:'translate'}),'empty_answer');});
test('uses UTC calendar days consistently across timezone offsets',()=>{assert.equal(getUtcDayKey(new Date('2026-12-16T23:30:00-05:00')),'2026-12-17');});
test('calculates the previous UTC day across a year boundary',()=>{assert.equal(getPreviousUtcDayKey('2027-01-01'),'2026-12-31');});
test('preserves legacy XP when initializing the reward ledger',()=>{assert.equal(calculateXpBaseline(80,5),30);assert.equal(calculateXpBaseline(20,5),-30);});
test('reconciles total XP from the baseline and unique rewards',()=>{assert.equal(calculateXpTotal(30,20),50);});
