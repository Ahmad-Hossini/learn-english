import { db, EndpointError } from 'sdk';
import { eq } from 'sdk/db';
import { users } from '../schema.js';
import { ensureUser } from '../lib/user.js';
export default async function (input = {}, ctx) {
  const user = await ensureUser(ctx.initData && ctx.initData.user);
  const update = {};
  if (input.language !== undefined) {
    if (!['en', 'fa'].includes(input.language)) throw new EndpointError('Unsupported language.', { code: 'INVALID_LANGUAGE' });
    update.language = input.language;
  }
  if (input.dailyGoal !== undefined) {
    const goal = Number(input.dailyGoal);
    if (!Number.isInteger(goal) || goal < 5 || goal > 60) throw new EndpointError('Daily goal must be 5–60 minutes.', { code: 'INVALID_GOAL' });
    update.dailyGoal = goal;
  }
  if (input.notifications !== undefined) {
    if (typeof input.notifications !== 'boolean') throw new EndpointError('Invalid notification setting.', { code: 'INVALID_NOTIFICATIONS' });
    update.notifications = input.notifications;
  }
  if (Object.keys(update).length) {
    update.updatedAt = Math.floor(Date.now() / 1000);
    await db.update(users).set(update).where(eq(users.id, user.id)).run();
  }
  return { saved: true, ...update };
}
