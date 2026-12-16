import { getPublicLessons, LEVELS, LESSONS } from '../lib/content.js';
import { ensureUser } from '../lib/user.js';
export default async function (input = {}, ctx) {
  await ensureUser(ctx.initData && ctx.initData.user);
  const value = typeof input.level === 'string' ? input.level.toUpperCase() : 'A1';
  const availableLevels = [...new Set(LESSONS.map((lesson) => lesson.level))];
  const level = LEVELS.includes(value) && availableLevels.includes(value) ? value : 'A1';
  return { level, levels: LEVELS, availableLevels, lessons: getPublicLessons().filter((lesson) => lesson.level === level) };
}
