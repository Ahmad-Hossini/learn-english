import { db } from 'sdk';
import { eq, desc } from 'sdk/db';
import { progress, mistakes, streaks, xpLog } from '../schema.js';
import { ensureUser } from '../lib/user.js';
import { ensureXpLedger } from '../lib/xpLedger.js';
import { LESSONS } from '../lib/content.js';
import { buildLearningPlan } from '../lib/learningEngine.js';

export default async function (_input, ctx) {
  const user = await ensureUser(ctx.initData && ctx.initData.user);
  const xpTotal = await ensureXpLedger(user);
  const userProgress = await db.select().from(progress).where(eq(progress.userId, user.id)).all();
  const userMistakes = await db.select().from(mistakes).where(eq(mistakes.userId, user.id)).all();
  const streak = await db.select().from(streaks).where(eq(streaks.userId, user.id)).get();
  const recentXp = await db.select().from(xpLog).where(eq(xpLog.userId, user.id)).orderBy(desc(xpLog.createdAt)).limit(10).all();
  const learningPlan = buildLearningPlan(
    LESSONS.filter((lesson) => lesson.level === user.level),
    userProgress,
    userMistakes,
  );
  return {
    user: {
      id: user.id, firstName: user.firstName, username: user.username,
      language: user.language, level: user.level, dailyGoal: user.dailyGoal,
      notifications: user.notifications, xpTotal,
    },
    stats: {
      completedLessons: userProgress.filter((item) => item.completed).length,
      totalLessons: LESSONS.length,
      openMistakes: userMistakes.filter((item) => !item.resolved).length,
      dueMistakes: userMistakes.filter((item) => !item.resolved && item.dueAt <= Math.floor(Date.now() / 1000)).length,
    },
    streak: streak || { currentDays: 0, bestDays: 0, lastStudyDate: null },
    recentXp,
    learningPlan,
    progress: userProgress,
  };
}
