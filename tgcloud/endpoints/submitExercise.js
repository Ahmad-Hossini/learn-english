import { db } from 'sdk';
import { eq, and, sql } from 'sdk/db';
import { users, progress, exerciseAttempts, mistakes, xpLog, streaks, badges } from '../schema.js';
import { ensureUser } from '../lib/user.js';
import { findExercise } from '../lib/content.js';
import { evaluateAnswer, reviewInterval } from '../lib/learningEngine.js';

const dayKey = () => new Date().toISOString().slice(0, 10);
async function updateStreak(userId) {
  const today = dayKey();
  const current = await db.select().from(streaks).where(eq(streaks.userId, userId)).get();
  if (!current) {
    await db.insert(streaks).values({ userId, currentDays: 1, bestDays: 1, lastStudyDate: today }).run();
    return { currentDays: 1, bestDays: 1 };
  }
  if (current.lastStudyDate === today) return current;
  const yesterday = new Date(Date.parse(today + 'T00:00:00Z') - 86400000).toISOString().slice(0, 10);
  const currentDays = current.lastStudyDate === yesterday ? current.currentDays + 1 : 1;
  const bestDays = Math.max(current.bestDays, currentDays);
  await db.update(streaks).set({ currentDays, bestDays, lastStudyDate: today }).where(eq(streaks.userId, userId)).run();
  return { currentDays, bestDays };
}
export default async function (input = {}, ctx) {
  const user = await ensureUser(ctx.initData && ctx.initData.user);
  const exerciseId = typeof input.exerciseId === 'string' ? input.exerciseId.slice(0, 80) : '';
  const answer = typeof input.answer === 'string' ? input.answer.slice(0, 500) : '';
  if (!exerciseId || !answer.trim()) return { error: 'Please provide an answer.' };
  const found = findExercise(exerciseId);
  if (!found) return { error: 'Exercise not found.' };
  const lesson = found.lesson;
  const exercise = found.exercise;
  const result = evaluateAnswer(exercise, answer);
  const previousPass = await db.select().from(exerciseAttempts)
    .where(and(eq(exerciseAttempts.userId, user.id), eq(exerciseAttempts.exerciseId, exerciseId), eq(exerciseAttempts.correct, true))).get();
  await db.insert(exerciseAttempts).values({
    userId: user.id, lessonId: lesson.id, exerciseId, answer,
    correct: result.correct, errorType: result.errorType,
  }).run();

  const previousMistake = await db.select().from(mistakes)
    .where(and(eq(mistakes.userId, user.id), eq(mistakes.exerciseId, exerciseId))).get();
  if (!result.correct) {
    const repetitions = (previousMistake ? previousMistake.repetitions : 0) + 1;
    const dueAt = Math.floor(Date.now() / 1000) + reviewInterval(repetitions);
    if (previousMistake) {
      await db.update(mistakes).set({ userAnswer: answer, expectedAnswer: result.correctAnswer, errorType: result.errorType, repetitions, dueAt, resolved: false })
        .where(eq(mistakes.id, previousMistake.id)).run();
    } else {
      await db.insert(mistakes).values({ userId: user.id, lessonId: lesson.id, exerciseId, userAnswer: answer, expectedAnswer: result.correctAnswer, errorType: result.errorType, repetitions, dueAt }).run();
    }
  } else if (previousMistake && !previousMistake.resolved) {
    await db.update(mistakes).set({ resolved: true }).where(eq(mistakes.id, previousMistake.id)).run();
  }

  const attempts = await db.select().from(exerciseAttempts)
    .where(and(eq(exerciseAttempts.userId, user.id), eq(exerciseAttempts.lessonId, lesson.id))).all();
  const passed = new Set(attempts.filter((row) => row.correct).map((row) => row.exerciseId));
  const completed = lesson.exercises.every((item) => passed.has(item.id));
  const score = Math.round((passed.size / lesson.exercises.length) * 100);
  const oldProgress = await db.select().from(progress)
    .where(and(eq(progress.userId, user.id), eq(progress.lessonId, lesson.id))).get();
  const now = Math.floor(Date.now() / 1000);
  if (oldProgress) {
    await db.update(progress).set({ completed, score, attempts: oldProgress.attempts + 1, updatedAt: now })
      .where(eq(progress.id, oldProgress.id)).run();
  } else {
    await db.insert(progress).values({ userId: user.id, lessonId: lesson.id, completed, score, attempts: 1, updatedAt: now }).run();
  }

  const xpEarned = result.correct && !previousPass ? 10 : 0;
  if (xpEarned) {
    await db.update(users).set({ xpTotal: sql`${users.xpTotal} + ${xpEarned}`, updatedAt: now }).where(eq(users.id, user.id)).run();
    await db.insert(xpLog).values({ userId: user.id, amount: xpEarned, reason: 'exercise_first_pass', referenceId: exerciseId }).run();
  }
  const streak = await updateStreak(user.id);
  if (completed) {
    const badge = await db.select().from(badges).where(and(eq(badges.userId, user.id), eq(badges.badgeKey, 'first_lesson'))).get();
    if (!badge) await db.insert(badges).values({ userId: user.id, badgeKey: 'first_lesson' }).run();
  }
  return { correct: result.correct, errorType: result.errorType, feedback: result.feedback, correctAnswer: result.correctAnswer, explanation: exercise.explanation, xpEarned, lessonCompleted: completed, lessonScore: score, streak };
}
