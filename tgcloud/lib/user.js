import { db } from 'sdk';
import { eq } from 'sdk/db';
import { users } from '../schema.js';

export async function ensureUser(telegramUser) {
  if (!telegramUser || !Number.isSafeInteger(telegramUser.id)) throw new Error('Verified Telegram user is missing.');
  const firstName = String(telegramUser.first_name || 'Learner').slice(0, 80);
  const username = telegramUser.username ? String(telegramUser.username).slice(0, 64) : null;
  await db.insert(users).values({ id: telegramUser.id, firstName, username, updatedAt: new Date() })
    .onConflictDoUpdate({ target: users.id, set: { firstName, username, updatedAt: new Date() } }).run();
  return db.select().from(users).where(eq(users.id, telegramUser.id)).get();
}
