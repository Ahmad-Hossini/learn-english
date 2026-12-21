import { db, EndpointError } from 'sdk';
import { sql } from 'sdk/db';
import { ensureUser } from '../lib/user.js';
import { isOwnerTelegramUser } from '../lib/ownerAccess.js';
import { buildDailySeries, resolveAnalyticsWindow } from '../lib/ownerAnalytics.js';

export default async function (input = {}, ctx) {
  // Telegram Serverless verifies initData before endpoint invocation.
  // Authorize before touching or updating user records.
  const telegramUser = ctx?.initData?.user;
  if (!isOwnerTelegramUser(telegramUser)) {
    throw new EndpointError('Owner access is not permitted.', { code: 'FORBIDDEN' });
  }

  await ensureUser(telegramUser);
  const window = resolveAnalyticsWindow(input.period);

  // Use explicit SQL for analytics aggregates. The table-bound query builder
  // was producing an invalid "undefined" identifier for these projections.
  const [
    totalUsersRow,
    completedLessonsRow,
    totalAttemptsRow,
    newUsersRow,
    activeLearnersRow,
    recentUsers,
    dailyUsers,
    dailyActive,
    dailyCompleted,
  ] = await Promise.all([
    db.get(sql`SELECT COUNT(*) AS total FROM users WHERE id <> ${telegramUser.id}`),
    db.get(sql`SELECT COUNT(*) AS total FROM progress WHERE completed = 1`),
    db.get(sql`SELECT COUNT(*) AS total FROM exercise_attempts`),
    db.get(sql`SELECT COUNT(*) AS total FROM users
      WHERE id <> ${telegramUser.id} AND created_at >= ${window.start} AND created_at < ${window.end}`),
    db.get(sql`SELECT COUNT(DISTINCT user_id) AS total FROM exercise_attempts
      WHERE user_id <> ${telegramUser.id} AND created_at >= ${window.start} AND created_at < ${window.end}`),
    db.all(sql`SELECT id, first_name AS firstName, username, level, created_at AS createdAt
      FROM users WHERE id <> ${telegramUser.id}
      ORDER BY created_at DESC LIMIT 10`),
    db.all(sql`SELECT date(created_at, 'unixepoch') AS date, COUNT(*) AS total
      FROM users
      WHERE id <> ${telegramUser.id} AND created_at >= ${window.start} AND created_at < ${window.end}
      GROUP BY date(created_at, 'unixepoch')`),
    db.all(sql`SELECT date(created_at, 'unixepoch') AS date, COUNT(DISTINCT user_id) AS total
      FROM exercise_attempts
      WHERE user_id <> ${telegramUser.id} AND created_at >= ${window.start} AND created_at < ${window.end}
      GROUP BY date(created_at, 'unixepoch')`),
    db.all(sql`SELECT date(completed_at, 'unixepoch') AS date, COUNT(*) AS total
      FROM progress
      WHERE completed = 1 AND completed_at IS NOT NULL
        AND completed_at >= ${window.start} AND completed_at < ${window.end}
      GROUP BY date(completed_at, 'unixepoch')`),
  ]);

  return {
    authorized: true,
    period: window.period,
    stats: {
      totalUsers: Number(totalUsersRow?.total) || 0,
      newUsers: Number(newUsersRow?.total) || 0,
      activeLearners: Number(activeLearnersRow?.total) || 0,
      completedLessons: Number(completedLessonsRow?.total) || 0,
      totalAttempts: Number(totalAttemptsRow?.total) || 0,
    },
    series: buildDailySeries(window, { users: dailyUsers, active: dailyActive, completed: dailyCompleted }),
    recentUsers,
  };
}
