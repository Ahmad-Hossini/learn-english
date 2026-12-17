import { db, EndpointError } from 'sdk';
import { desc, eq } from 'sdk/db';
import { users, progress, exerciseAttempts } from '../schema.js';
import { ensureUser } from '../lib/user.js';

export default async function (_input, ctx) {
  const user = await ensureUser(ctx.initData && ctx.initData.user);
  const configured = globalThis.process?.env?.LEARN_ENGLISH_OWNER_IDS || '';
  const allowed = configured.split(',').map((value) => value.trim()).filter((value) => /^\d+$/.test(value)).map(Number);
  if (!allowed.includes(user.id)) throw new EndpointError('Owner access is not permitted.', { code: 'FORBIDDEN' });
  const [allUsers, allProgress, allAttempts] = await Promise.all([db.select().from(users).all(),db.select().from(progress).all(),db.select().from(exerciseAttempts).all()]);
  const recentUsers=[...allUsers].sort((a,b)=>b.updatedAt-a.updatedAt).slice(0,10);
  return { authorized:true, stats:{totalUsers:allUsers.length,completedLessons:allProgress.filter((row)=>row.completed).length,totalAttempts:allAttempts.length}, recentUsers:recentUsers.map((row)=>({id:row.id,firstName:row.firstName,username:row.username,level:row.level,updatedAt:row.updatedAt})) };
}
