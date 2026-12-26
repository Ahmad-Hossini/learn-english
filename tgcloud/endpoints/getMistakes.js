import { db } from 'sdk';
import { eq, and, asc } from 'sdk/db';
import { mistakes } from '../schema.js';
import { findExercise } from '../lib/content.js';
import { getStagePrompt } from '../lib/assessment.js';
import { ensureUser } from '../lib/user.js';
export default async function (_input, ctx) {
  const user = await ensureUser(ctx.initData && ctx.initData.user);
  const rows = await db.select().from(mistakes).where(and(eq(mistakes.userId, user.id), eq(mistakes.resolved, false))).orderBy(asc(mistakes.dueAt)).limit(100).all();
  return rows.map(({ id, exerciseId, lessonId, userAnswer, expectedAnswer, errorType, repetitions, dueAt }) => {
    const found = findExercise(exerciseId);
    return {
      id, exerciseId, lessonId, userAnswer, expectedAnswer, errorType, repetitions, dueAt,
      due: dueAt <= Math.floor(Date.now() / 1000), prompt: found?.exercise.prompt || getStagePrompt(exerciseId) || 'Review this exercise'
    };
  });
}
