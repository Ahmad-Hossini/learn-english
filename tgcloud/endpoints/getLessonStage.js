import { ensureUser } from '../lib/user.js';
import { LESSONS, isLessonUnlocked } from '../lib/content.js';
import { db } from 'sdk';
import { eq } from 'sdk/db';
import { progress } from '../schema.js';
import { getLessonStageData } from '../lib/assessment.js';

export default async function (input = {}, ctx) {
  const user = await ensureUser(ctx.initData && ctx.initData.user);
  const lessonId = typeof input.lessonId === 'string' ? input.lessonId.slice(0, 100) : '';
  const lesson = LESSONS.find((item) => item.id === lessonId);
  if (!lesson) return { error: 'Lesson not found.' };
  const rows = await db.select().from(progress).where(eq(progress.userId, user.id)).all();
  const completed = new Set(rows.filter((row) => row.completed).map((row) => row.lessonId));
  if (!isLessonUnlocked(lesson, completed)) return { error: 'Complete the previous lesson first.', code: 'LESSON_LOCKED' };
  const data = getLessonStageData(lessonId);
  return data || { error: 'Create and assessment tasks are not available for this lesson yet.' };
}
