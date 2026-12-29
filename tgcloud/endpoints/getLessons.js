import { db } from 'sdk';
import { eq } from 'sdk/db';
import { progress } from '../schema.js';
import { getPublicLessons, LEVELS, LESSONS, isLessonUnlocked } from '../lib/content.js';
import { ensureUser } from '../lib/user.js';
export default async function (input = {}, ctx) {
  const user = await ensureUser(ctx.initData && ctx.initData.user);
  const completedRows = await db.select().from(progress).where(eq(progress.userId, user.id)).all();
  const completedIds = new Set(completedRows.filter((row) => row.completed).map((row) => row.lessonId));
  const value = typeof input.level === 'string' ? input.level.toUpperCase() : 'A1';
  const availableLevels = [...new Set(LESSONS.map((lesson) => lesson.level))];
  const level = LEVELS.includes(value) && availableLevels.includes(value) ? value : 'A1';
  const lessons = getPublicLessons().filter((lesson) => lesson.level === level).map((lesson) => {
    const completed = completedIds.has(lesson.id);
    const unlocked = isLessonUnlocked(lesson, completedIds);
    if (completed || unlocked) return { ...lesson, completed, unlocked };
    // Locked lessons expose only catalogue metadata, not teaching material or exercises.
    return {
      id: lesson.id, level: lesson.level, order: lesson.order,
      title: lesson.title, titleFa: lesson.titleFa,
      description: lesson.description, descriptionFa: lesson.descriptionFa,
      duration: lesson.duration, completed: false, unlocked: false,
    };
  });
  return { level, levels: LEVELS, availableLevels, lessons };
}
