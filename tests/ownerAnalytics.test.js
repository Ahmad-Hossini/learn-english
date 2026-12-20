import test from 'node:test';
import assert from 'node:assert/strict';
import { buildDailySeries, resolveAnalyticsWindow } from '../tgcloud/lib/ownerAnalytics.js';

test('analytics window accepts supported periods and defaults invalid input to 30 days', () => {
  const now = Date.parse('2026-12-21T12:30:00.000Z');
  assert.equal(resolveAnalyticsWindow('7d', now).days, 7);
  assert.equal(resolveAnalyticsWindow('90d', now).period, '90d');
  assert.equal(resolveAnalyticsWindow('all', now).period, '30d');
});

test('analytics window uses UTC day boundaries and includes the current day', () => {
  const window = resolveAnalyticsWindow('7d', Date.parse('2026-12-21T12:30:00.000Z'));
  assert.equal(window.start, Date.parse('2026-12-15T00:00:00.000Z') / 1000);
  assert.equal(window.end, Date.parse('2026-12-22T00:00:00.000Z') / 1000);
});

test('daily series fills missing days with zero and merges daily metrics', () => {
  const window = { days: 2, start: Date.parse('2026-12-20T00:00:00.000Z') / 1000 };
  assert.deepEqual(buildDailySeries(window, {
    users: [{ date: '2026-12-20', total: 3 }],
    active: [{ date: '2026-12-21', total: 2 }],
    completed: [{ date: '2026-12-21', total: 1 }],
  }), [
    { date: '2026-12-20', newUsers: 3, activeLearners: 0, completedLessons: 0 },
    { date: '2026-12-21', newUsers: 0, activeLearners: 2, completedLessons: 1 },
  ]);
});
