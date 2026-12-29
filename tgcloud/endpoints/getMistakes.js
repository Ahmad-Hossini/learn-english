import { db } from 'sdk';
import { eq, and, asc } from 'sdk/db';
import { mistakes } from '../schema.js';
import { findExercise } from '../lib/content.js';
import { getStagePrompt } from '../lib/assessment.js';
import { ensureUser } from '../lib/user.js';
import { sortMistakesForReview } from '../lib/learningEngine.js';

const REVIEW_GUIDANCE = {
  word_order: 'واژه‌ها درست‌اند؛ ترتیب جمله را به شکل فاعل + فعل + مفعول بچین.',
  third_person_s: 'با he، she و it معمولاً به فعل s یا es اضافه می‌شود.',
  do_does: 'برای he، she و it از does استفاده کن؛ بعد از does فعل ساده می‌آید.',
  sentence_structure: 'بخش‌های جمله را بررسی کن: چه کسی؟ چه کاری؟ چه چیزی یا کجا؟',
  empty_answer: 'این بار یک پاسخ کامل بنویس؛ حتی یک جمله کوتاه هم کافی است.',
  grammar_or_word_choice: 'به شکل فعل و انتخاب واژه‌ها دقت کن و پاسخ را با مثال درس مقایسه کن.',
};

export default async function (_input, ctx) {
  const user = await ensureUser(ctx.initData && ctx.initData.user);
  const rows = await db.select().from(mistakes)
    .where(and(eq(mistakes.userId, user.id), eq(mistakes.resolved, false)))
    .orderBy(asc(mistakes.dueAt)).limit(100).all();
  const now = Math.floor(Date.now() / 1000);
  return sortMistakesForReview(rows, now).map((row) => {
    const found = findExercise(row.exerciseId);
    return {
      id: row.id,
      exerciseId: row.exerciseId,
      lessonId: row.lessonId,
      userAnswer: row.userAnswer,
      expectedAnswer: row.expectedAnswer,
      errorType: row.errorType,
      repetitions: row.repetitions,
      dueAt: row.dueAt,
      due: Number(row.dueAt) <= now,
      difficulty: row.repetitions >= 3 ? 'hard' : row.repetitions >= 2 ? 'medium' : 'normal',
      prompt: found?.exercise.prompt || getStagePrompt(row.exerciseId) || 'Review this exercise',
      explanation: found?.exercise.explanation || '',
      guidanceFa: REVIEW_GUIDANCE[row.errorType] || 'پاسخ خود را با الگوی درس مقایسه کن و دوباره تلاش کن.',
    };
  });
}
