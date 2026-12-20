import { db } from 'sdk';
import { and, eq, sql } from 'sdk/db';
import { exerciseAttempts, exerciseRewards, users, xpBaselines, xpLog } from '../schema.js';
import { calculateXpBaseline, calculateXpTotal, XP_PER_EXERCISE } from './learningEngine.js';

async function reconcileXpTotal(userId) {
  const baseline = await db.select().from(xpBaselines).where(eq(xpBaselines.userId, userId)).get();
  if (!baseline) throw new Error('XP baseline is missing.');
  // Compute from the authoritative tables inside one SQLite UPDATE. Reading
  // the SUM first and writing it later can overwrite a newer concurrent reward.
  await db.update(users).set({
    xpTotal: sql`COALESCE((SELECT base_xp FROM xp_baselines WHERE user_id = ${userId}), 0)
      + COALESCE((SELECT SUM(xp_awarded) FROM exercise_rewards WHERE user_id = ${userId}), 0)`,
    updatedAt: Math.floor(Date.now() / 1000),
  }).where(eq(users.id, userId)).run();
  const updatedUser = await db.select().from(users).where(eq(users.id, userId)).get();
  return updatedUser?.xpTotal ?? calculateXpTotal(baseline.baseXp, 0);
}

// Backfill the ledger once per user so existing XP is preserved and old passes
// cannot be rewarded again after deployment.
export async function ensureXpLedger(user) {
  const existingBaseline = await db.select().from(xpBaselines)
    .where(eq(xpBaselines.userId, user.id)).get();
  if (!existingBaseline) {
    const passedExercises = await db.select({ exerciseId: exerciseAttempts.exerciseId })
      .from(exerciseAttempts)
      .where(and(eq(exerciseAttempts.userId, user.id), eq(exerciseAttempts.correct, true)))
      .groupBy(exerciseAttempts.exerciseId)
      .all();

    if (passedExercises.length) {
      await db.insert(exerciseRewards).values(passedExercises.map(({ exerciseId }) => ({
        userId: user.id, exerciseId, xpAwarded: XP_PER_EXERCISE,
      }))).onConflictDoNothing({ target: [exerciseRewards.userId, exerciseRewards.exerciseId] }).run();
    }

    const baseXp = calculateXpBaseline(user.xpTotal, passedExercises.length);
    await db.insert(xpBaselines).values({ userId: user.id, baseXp })
      .onConflictDoNothing({ target: xpBaselines.userId }).run();
  }
  return reconcileXpTotal(user.id);
}

// The unique (user, exercise) row is the atomic gate: concurrent correct
// submissions can create at most one first-pass reward.
export async function awardExerciseXp(userId, exerciseId) {
  const inserted = await db.insert(exerciseRewards).values({
    userId, exerciseId, xpAwarded: XP_PER_EXERCISE,
  }).onConflictDoNothing({
    target: [exerciseRewards.userId, exerciseRewards.exerciseId],
  }).returning().run();

  if (!inserted.length) {
    await reconcileXpTotal(userId);
    return 0;
  }

  // The reward ledger is authoritative. The activity log is supplementary;
  // a log write failure must not undo or hide an already-recorded reward.
  try {
    await db.insert(xpLog).values({
      userId, amount: XP_PER_EXERCISE, reason: 'exercise_first_pass', referenceId: exerciseId,
    }).run();
  } catch (error) {
    console.error('XP activity log write failed after reward was recorded:', error);
  }

  await reconcileXpTotal(userId);
  return XP_PER_EXERCISE;
}
