import test from 'node:test';
import assert from 'node:assert/strict';
import { getMessages, isRtlLanguage, supportedLanguages } from '../src/lib/i18n.js';
test('supports English and Persian locales',()=>{assert.deepEqual(supportedLanguages,['en','fa']);assert.equal(getMessages('en').home,'Home');assert.equal(getMessages('fa').home,'خانه');assert.equal(getMessages('fa').retry,'تلاش دوباره');});
test('falls back to English for unknown locales',()=>{assert.equal(getMessages('fr').home,'Home');});
test('identifies Persian as right-to-left',()=>{assert.equal(isRtlLanguage('fa'),true);assert.equal(isRtlLanguage('en'),false);});
test('provides the review action label in both supported locales',()=>{assert.equal(getMessages('en').practiceAgain,'Practice again');assert.equal(getMessages('fa').practiceAgain,'تمرین دوباره');});

test('provides first-launch onboarding copy in both supported locales',()=>{
 assert.equal(getMessages('en').chooseStartingLevel,'Choose your starting level');
 assert.equal(getMessages('fa').chooseStartingLevel,'سطح شروع خود را انتخاب کنید');
 assert.match(getMessages('en').placementDescription,/not available yet/i);
 assert.match(getMessages('fa').placementDescription,/آزمون تعیین سطح معتبر هنوز آماده نیست/);
});
