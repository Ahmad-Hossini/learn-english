import { db } from 'sdk';
import { eq, and, sql } from 'sdk/db';
import { progress, exerciseAttempts, mistakes, streaks, badges } from '../schema.js';
import { ensureUser } from '../lib/user.js';
import { findExercise } from '../lib/content.js';
import { evaluateAnswer, reviewInterval, getUtcDayKey, getPreviousUtcDayKey } from '../lib/learningEngine.js';
import { ensureXpLedger, awardExerciseXp } from '../lib/xpLedger.js';

async function updateStreak(userId) {
  const today = getUtcDayKey();
  const yesterday = getPreviousUtcDayKey(today);
  const [streak] = await db.insert(streaks).values({
    userId, currentDays: 1, bestDays: 1, lastStudyDate: today,
  }).onConflictDoUpdate({
    target: streaks.userId,
    set: {
      currentDays: sql`CASE
        WHEN ${streaks.lastStudyDate} = ${today} THEN ${streaks.currentDays}
        WHEN ${streaks.lastStudyDate} = ${yesterday} THEN ${streaks.currentDays} + 1
        ELSE 1
      END`,
      bestDays: sql`MAX(${streaks.bestDays}, CASE
        WHEN ${streaks.lastStudyDate} = ${today} THEN ${streaks.currentDays}
        WHEN ${streaks.lastStudyDate} = ${yesterday} THEN ${streaks.currentDays} + 1
        ELSE 1
      END)`,
      lastStudyDate: today,
    },
  }).returning().run();
  return streak || { currentDays: 1, bestDays: 1, lastStudyDate: today };
}

export default async function (input = {}, ctx) {
  const user = await ensureUser(ctx.initData && ctx.initData.user);
  const exerciseId = typeof input.exerciseId === 'string' ? input.exerciseId.slice(0, 80) : '';
  const answer = typeof input.answer === 'string' ? input.answer.slice(0, 500) : '';
  if (!exerciseId || !answer.trim()) return { error: 'Please provide an answer.' };

  const found = findExercise(exerciseId);
  if (!found) return { error: 'Exercise not found.' };
  const { lesson, exercise } = found;
  await ensureXpLedger(user);

  const result = evaluateAnswer(exercise, answer);
  await db.insert(exerciseAttempts).values({
    userId: user.id, lessonId: lesson.id, exerciseId, answer,
    correct: result.correct, errorType: result.errorType,
  }).run();

  const now = Math.floor(Date.now() / 1000);
  if (!result.correct) {
    await db.insert(mistakes).values({
      userId: user.id, lessonId: lesson.id, exerciseId, userAnswer: answer,
      expectedAnswer: result.correctAnswer, errorType: result.errorType,
      repetitions: 1, dueAt: now + reviewInterval(1), resolved: false,
    }).onConflictDoUpdate({
      target: [mistakes.userId, mistakes.exerciseId],
      set: {
        userAnswer: answer,
        expectedAnswer: result.correctAnswer,
        errorType: result.errorType,
        repetitions: sql`${mistakes.repetitions} + 1`,
        dueAt: sql`${now} + CASE
          WHEN ${mistakes.repetitions} = 1 THEN 259200
          WHEN ${mistakes.repetitions} = 2 THEN 604800
          WHEN ${mistakes.repetitions} = 3 THEN 1209600
          ELSE 2592000
        END`,
        resolved: false,
      },
    }).run();
  } else {
    await db.update(mistakes).set({ resolved: true })
      .where(and(
        eq(mistakes.userId, user.id),
        eq(mistakes.exerciseId, exerciseId),
        eq(mistakes.resolved, false),
      )).run();
  }

  const attempts = await db.select().from(exerciseAttempts)
    .where(and(eq(exerciseAttempts.userId, user.id), eq(exerciseAttempts.lessonId, lesson.id))).all();
  const passed = new Set(attempts.filter((row) => row.correct).map((row) => row.exerciseId));
  const completed = lesson.exercises.every((item) => passed.has(item.id));
  const score = Math.round((passed.size / lesson.exercises.length) * 100);

  // Upsert against the existing unique key so concurrent submissions cannot
  // create duplicate progress rows or increment attempts from a stale read.
  await db.insert(progress).values({
    userId: user.id, lessonId: lesson.id, completed, score, attempts: 1, updatedAt: now,
  }).onConflictDoUpdate({
    target: [progress.userId, progress.lessonId],
    set: {
      completed: sql`CASE WHEN ${progress.completed} = 1 OR ${completed ? 1 : 0} = 1 THEN 1 ELSE 0 END`,
      score: sql`MAX(${progress.score}, ${score})`,
      attempts: sql`${progress.attempts} + 1`,
      updatedAt: now,
    },
  }).run();

  const xpEarned = result.correct ? await awardExerciseXp(user.id, exerciseId) : 0;
  const streak = await updateStreak(user.id);

  if (completed) {
    await db.insert(badges).values({ userId: user.id, badgeKey: 'first_lesson' })
      .onConflictDoNothing({ target: [badges.userId, badges.badgeKey] }).run();
  }

  return {
    correct: result.correct, errorType: result.errorType, feedback: result.feedback,
    correctAnswer: result.correctAnswer, explanation: exercise.explanation,
    xpEarned, lessonCompleted: completed, lessonScore: score, streak,
  };
}
