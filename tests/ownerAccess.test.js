import test from 'node:test';
import assert from 'node:assert/strict';
import { isOwnerTelegramUser } from '../tgcloud/lib/ownerAccess.js';

test('allows the configured owner Telegram account', () => {
  assert.equal(isOwnerTelegramUser({ id: 6822309164 }), true);
});

test('denies a different Telegram account', () => {
  assert.equal(isOwnerTelegramUser({ id: 123456789 }), false);
});

test('denies missing, string, fractional, and unsafe Telegram IDs', () => {
  assert.equal(isOwnerTelegramUser(undefined), false);
  assert.equal(isOwnerTelegramUser({}), false);
  assert.equal(isOwnerTelegramUser({ id: '6822309164' }), false);
  assert.equal(isOwnerTelegramUser({ id: 6822309164.5 }), false);
  assert.equal(isOwnerTelegramUser({ id: Number.MAX_SAFE_INTEGER + 1 }), false);
});
