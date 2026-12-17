import { db, EndpointError } from 'sdk';
import { users, progress, exerciseAttempts } from '../schema.js';
import { ensureUser } from '../lib/user.js';
import { isOwnerTelegramUser } from '../lib/ownerAccess.js';

export default async function (_input, ctx) {
  // Telegram Serverless verifies initData before endpoint invocation.
  // Check authorization before creating/updating any user records.
  const telegramUser = ctx?.initData?.user;
  if (!isOwnerTelegramUser(telegramUser)) {
    throw new EndpointError('Owner access is not permitted.', { code: 'FORBIDDEN' });
  }

  await ensureUser(telegramUser);
  const [allUsers, allProgress, allAttempts] = await Promise.all([
    db.select().from(users).all(),
    db.select().from(progress).all(),
    db.select().from(exerciseAttempts).all(),
  ]);
  const recentUsers = [...allUsers]
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .slice(0, 10);

  return {
    authorized: true,
    stats: {
      totalUsers: allUsers.length,
      completedLessons: allProgress.filter((row) => row.completed).length,
      totalAttempts: allAttempts.length,
    },
    recentUsers: recentUsers.map((row) => ({
      id: row.id,
      firstName: row.firstName,
      username: row.username,
      level: row.level,
      updatedAt: row.updatedAt,
    })),
  };
}
