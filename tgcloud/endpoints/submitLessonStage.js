import { db } from 'sdk';
import { eq, and, sql } from 'sdk/db';
import { exerciseAttempts, mistakes, progress } from '../schema.js';
import { ensureUser } from '../lib/user.js';
import { LESSONS, isLessonUnlocked } from '../lib/content.js';
import { evaluateCreate, evaluateAssessment, getAssessmentIds } from '../lib/assessment.js';
import { calculateMasteryResult, buildStageFeedback } from '../lib/lessonFlow.js';
import { reviewInterval } from '../lib/learningEngine.js';

export default async function (input = {}, ctx) {
  const user = await ensureUser(ctx.initData && ctx.initData.user);
  const lessonId = typeof input.lessonId === 'string' ? input.lessonId.slice(0, 100) : '';
  const stage = input.stage === 'create' || input.stage === 'test' ? input.stage : '';
  const answer = typeof input.answer === 'string' ? input.answer.slice(0, 500).trim() : '';
  const questionId = typeof input.questionId === 'string' ? input.questionId.slice(0, 80) : '';
  if (!lessonId || !stage || !answer) return { error: 'Please provide a valid stage answer.' };
  const lesson = LESSONS.find((item) => item.id === lessonId);
  if (!lesson) return { error: 'Lesson not found.' };
  const progressRows = await db.select().from(progress).where(eq(progress.userId, user.id)).all();
  const completed = new Set(progressRows.filter((row) => row.completed).map((row) => row.lessonId));
  if (!isLessonUnlocked(lesson, completed)) return { error: 'Complete the previous lesson first.', code: 'LESSON_LOCKED' };

  const result = stage === 'create'
    ? evaluateCreate(lessonId, answer)
    : evaluateAssessment(lessonId, questionId, answer);
  if (!result || result.available === false) return { error: 'This assessment item is not available.' };
  const exerciseId = stage === 'create' ? `stage:create:${lessonId}` : `stage:test:${lessonId}:${questionId}`;
  if (stage === 'test' && !getAssessmentIds(lessonId).includes(questionId)) return { error: 'Assessment question not found.' };
  const now = Math.floor(Date.now() / 1000);
  await db.insert(exerciseAttempts).values({
    userId: user.id, lessonId, exerciseId, answer,
    correct: result.correct, errorType: result.correct ? null : stage === 'create' ? 'independent_writing' : 'lesson_assessment',
  }).run();

  if (!result.correct) {
    await db.insert(mistakes).values({
      userId: user.id, lessonId, exerciseId, userAnswer: answer,
      expectedAnswer: result.expectedAnswer || 'Review the lesson pattern.',
      errorType: stage === 'create' ? 'independent_writing' : 'lesson_assessment',
      repetitions: 1, dueAt: now + reviewInterval(1), resolved: false,
    }).onConflictDoUpdate({
      target: [mistakes.userId, mistakes.exerciseId],
      set: {
        userAnswer: answer, expectedAnswer: result.expectedAnswer || 'Review the lesson pattern.',
        errorType: stage === 'create' ? 'independent_writing' : 'lesson_assessment',
        repetitions: sql`${mistakes.repetitions} + 1`,
        dueAt: sql`${now} + CASE
          WHEN ${mistakes.repetitions} = 1 THEN 259200
          WHEN ${mistakes.repetitions} = 2 THEN 604800
          WHEN ${mistakes.repetitions} = 3 THEN 1209600
          ELSE 2592000
        END`, resolved: false,
      },
    }).run();
  } else {
    await db.update(mistakes).set({ resolved: true }).where(and(
      eq(mistakes.userId, user.id), eq(mistakes.exerciseId, exerciseId), eq(mistakes.resolved, false),
    )).run();
  }

  const attempts = await db.select().from(exerciseAttempts).where(and(
    eq(exerciseAttempts.userId, user.id), eq(exerciseAttempts.lessonId, lessonId),
  )).all();
  const ids = getAssessmentIds(lessonId);
  const correctIds = attempts.filter((row) => row.correct && row.exerciseId.startsWith(`stage:test:${lessonId}:`))
    .map((row) => row.exerciseId.slice(`stage:test:${lessonId}:`.length));
  const createPassed = attempts.some((row) => row.exerciseId === `stage:create:${lessonId}` && row.correct);
  const mastery = calculateMasteryResult(correctIds, ids, createPassed, 80);
  if (mastery.passed) {
    await db.insert(progress).values({
      userId: user.id, lessonId, completed: true, score: mastery.score,
      attempts: 0, completedAt: now, updatedAt: now,
    }).onConflictDoUpdate({
      target: [progress.userId, progress.lessonId],
      set: {
        completed: true,
        score: sql`MAX(${progress.score}, ${mastery.score})`,
        completedAt: sql`COALESCE(${progress.completedAt}, ${now})`,
        updatedAt: now,
      },
    }).run();
  }
  const feedback = buildStageFeedback(stage, result.correct);
  return {
    correct: result.correct,
    feedback: feedback.en,
    feedbackFa: feedback.fa,
    correctAnswer: result.correct ? null : result.expectedAnswer,
    stage,
    mastery,
  };
}
