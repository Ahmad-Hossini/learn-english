import { db, EndpointError } from 'sdk';
import { and, eq, gte, isNotNull, ne, sql } from 'sdk/db';
import { users, progress, exerciseAttempts } from '../schema.js';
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
  const dayExpression = (column) => sql`date(${column}, 'unixepoch')`;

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
    db.select({ total: sql`count(*)` }).from(users).where(ne(users.id, telegramUser.id)).get(),
    db.select({ total: sql`count(*)` }).from(progress).where(eq(progress.completed, true)).get(),
    db.select({ total: sql`count(*)` }).from(exerciseAttempts).get(),
    db.select({ total: sql`count(*)` }).from(users).where(and(ne(users.id, telegramUser.id), gte(users.createdAt, window.start), sql`${users.createdAt} < ${window.end}`)).get(),
    db.select({ total: sql`count(distinct ${exerciseAttempts.userId})` }).from(exerciseAttempts)
      .where(and(ne(exerciseAttempts.userId, telegramUser.id), gte(exerciseAttempts.createdAt, window.start), sql`${exerciseAttempts.createdAt} < ${window.end}`)).get(),
    db.select({
      id: users.id, firstName: users.firstName, username: users.username, level: users.level, createdAt: users.createdAt,
    }).from(users).where(ne(users.id, telegramUser.id)).orderBy(sql`${users.createdAt} desc`).limit(10).all(),
    db.select({ date: dayExpression(users.createdAt), total: sql`count(*)` }).from(users)
      .where(and(ne(users.id, telegramUser.id), gte(users.createdAt, window.start), sql`${users.createdAt} < ${window.end}`))
      .groupBy(dayExpression(users.createdAt)).all(),
    db.select({ date: dayExpression(exerciseAttempts.createdAt), total: sql`count(distinct ${exerciseAttempts.userId})` })
      .from(exerciseAttempts)
      .where(and(ne(exerciseAttempts.userId, telegramUser.id), gte(exerciseAttempts.createdAt, window.start), sql`${exerciseAttempts.createdAt} < ${window.end}`))
      .groupBy(dayExpression(exerciseAttempts.createdAt)).all(),
    db.select({ date: dayExpression(progress.completedAt), total: sql`count(*)` }).from(progress)
      .where(and(eq(progress.completed, true), isNotNull(progress.completedAt), gte(progress.completedAt, window.start), sql`${progress.completedAt} < ${window.end}`))
      .groupBy(dayExpression(progress.completedAt)).all(),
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
