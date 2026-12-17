import test from 'node:test';
import assert from 'node:assert/strict';
import { buildStartReply, CHANNEL_URL, MINI_APP_URL } from '../tgcloud/lib/welcome.js';

test('start reply contains bilingual onboarding guidance', () => {
  const reply = buildStartReply();
  assert.match(reply.text, /Welcome to Learn English!/);
  assert.match(reply.text, /به Learn English خوش آمدید!/);
  assert.match(reply.text, /How to get started:/);
  assert.match(reply.text, /برای شروع:/);
});

test('start reply exposes exactly two buttons with the verified destinations', () => {
  const reply = buildStartReply();
  const rows = reply.reply_markup.inline_keyboard;
  const buttons = rows.flat();

  assert.equal(buttons.length, 2);
  assert.equal(rows.length, 2);
  assert.equal(buttons[0].url, CHANNEL_URL);
  assert.equal(CHANNEL_URL, 'https://t.me/EnglishPathHQ');
  assert.deepEqual(buttons[1].web_app, { url: MINI_APP_URL });
  assert.equal(MINI_APP_URL, 'https://app9033694492.tgcloud.ai/');
});
