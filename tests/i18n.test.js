import test from 'node:test';
import assert from 'node:assert/strict';
import { getMessages, isRtlLanguage, supportedLanguages } from '../src/lib/i18n.js';
test('supports English and Persian locales',()=>{assert.deepEqual(supportedLanguages,['en','fa']);assert.equal(getMessages('en').home,'Home');assert.equal(getMessages('fa').home,'خانه');assert.equal(getMessages('fa').retry,'تلاش دوباره');});
test('falls back to English for unknown locales',()=>{assert.equal(getMessages('fr').home,'Home');});
test('identifies Persian as right-to-left',()=>{assert.equal(isRtlLanguage('fa'),true);assert.equal(isRtlLanguage('en'),false);});
