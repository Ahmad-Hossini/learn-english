import { db } from 'sdk';
import { desc } from 'sdk/db';
import { users } from '../schema.js';
import { ensureUser } from '../lib/user.js';
export default async function (_input, ctx) {
  await ensureUser(ctx.initData && ctx.initData.user);
  const rows = await db.select().from(users).orderBy(desc(users.xpTotal)).limit(20).all();
  return rows.map((row, index) => ({ rank: index + 1, firstName: row.firstName, level: row.level, xp: row.xpTotal }));
}
