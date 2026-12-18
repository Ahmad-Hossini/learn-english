import { db, EndpointError } from 'sdk';
import { eq } from 'sdk/db';
import { users } from '../schema.js';
import { LEVELS, LESSONS } from '../lib/content.js';
import { ensureUser } from '../lib/user.js';
export default async function (input = {}, ctx) {
  const user = await ensureUser(ctx.initData && ctx.initData.user);
  const level = typeof input.level === 'string' ? input.level.toUpperCase() : '';
  if (!LEVELS.includes(level)) throw new EndpointError('Choose a valid learning level.', { code: 'INVALID_LEVEL' });
  if (!LESSONS.some((lesson) => lesson.level === level)) throw new EndpointError('This level does not have lessons yet.', { code: 'LEVEL_NOT_AVAILABLE' });
  await db.update(users).set({ level, updatedAt: Math.floor(Date.now() / 1000) }).where(eq(users.id, user.id)).run();
  return { level };
}
