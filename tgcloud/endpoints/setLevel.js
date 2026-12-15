import { db, EndpointError } from 'sdk';
import { eq } from 'sdk/db';
import { users } from '../schema.js';
import { LEVELS } from '../lib/content.js';
import { ensureUser } from '../lib/user.js';
export default async function (input = {}, ctx) {
  const user = await ensureUser(ctx.initData && ctx.initData.user);
  const level = typeof input.level === 'string' ? input.level.toUpperCase() : '';
  if (!LEVELS.includes(level)) throw new EndpointError('Choose a valid CEFR level.', { code: 'INVALID_LEVEL' });
  await db.update(users).set({ level, updatedAt: Math.floor(Date.now() / 1000) }).where(eq(users.id, user.id)).run();
  return { level };
}
