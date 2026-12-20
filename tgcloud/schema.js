import { table, integer, text, boolean, json, index, uniqueIndex, sql } from 'sdk/db';

// Serverless SQLite has no foreign-key enforcement. Relationships are validated in application code.
export const users = table('users', {
  id: integer('id').primaryKey(),
  firstName: text('first_name').notNull(),
  username: text('username'),
  language: text('language').notNull().default('en'),
  level: text('level').notNull().default('A1'),
  dailyGoal: integer('daily_goal').notNull().default(10),
  notifications: boolean('notifications').notNull().default(true),
  xpTotal: integer('xp_total').notNull().default(0),
  createdAt: integer('created_at').notNull().default(sql.raw('(unixepoch())')),
  updatedAt: integer('updated_at').notNull().default(sql.raw('(unixepoch())')),
}, (t) => ({ createdAt: index('idx_users_created_at').on(t.createdAt) }));
export const lessons = table('lessons', {
  id: text('id').primaryKey(), level: text('level').notNull(), title: text('title').notNull(),
  description: text('description').notNull(), orderIndex: integer('order_index').notNull(),
  active: boolean('active').notNull().default(true),
});
export const exercises = table('exercises', {
  id: text('id').primaryKey(), lessonId: text('lesson_id').notNull(), type: text('type').notNull(),
  prompt: text('prompt').notNull(), payload: json('payload').notNull(), orderIndex: integer('order_index').notNull(),
});
export const progress = table('progress', {
  id: integer('id').primaryKey({ autoIncrement: true }), userId: integer('user_id').notNull(),
  lessonId: text('lesson_id').notNull(), completed: boolean('completed').notNull().default(false),
  score: integer('score').notNull().default(0), attempts: integer('attempts').notNull().default(0),
  completedAt: integer('completed_at'),
  updatedAt: integer('updated_at').notNull().default(sql.raw('(unixepoch())')),
}, (t) => ({ userLesson: uniqueIndex('uq_progress_user_lesson').on(t.userId, t.lessonId), userIdx: index('idx_progress_user').on(t.userId), completedDate: index('idx_progress_completed_at').on(t.completedAt) }));
export const exerciseAttempts = table('exercise_attempts', {
  id: integer('id').primaryKey({ autoIncrement: true }), userId: integer('user_id').notNull(),
  lessonId: text('lesson_id').notNull(), exerciseId: text('exercise_id').notNull(),
  answer: text('answer').notNull(), correct: boolean('correct').notNull(), errorType: text('error_type'),
  createdAt: integer('created_at').notNull().default(sql.raw('(unixepoch())')),
}, (t) => ({ userLesson: index('idx_attempt_user_lesson').on(t.userId, t.lessonId), exercise: index('idx_attempt_user_exercise').on(t.userId, t.exerciseId), createdAt: index('idx_attempt_created_at').on(t.createdAt) }));
export const mistakes = table('mistakes', {
  id: integer('id').primaryKey({ autoIncrement: true }), userId: integer('user_id').notNull(),
  lessonId: text('lesson_id').notNull(), exerciseId: text('exercise_id').notNull(),
  userAnswer: text('user_answer').notNull(), expectedAnswer: text('expected_answer').notNull(),
  errorType: text('error_type').notNull(), repetitions: integer('repetitions').notNull().default(1),
  dueAt: integer('due_at').notNull(), resolved: boolean('resolved').notNull().default(false),
  createdAt: integer('created_at').notNull().default(sql.raw('(unixepoch())')),
}, (t) => ({ due: index('idx_mistakes_due').on(t.userId, t.resolved, t.dueAt), exercise: uniqueIndex('uq_mistake_user_exercise').on(t.userId, t.exerciseId) }));
export const xpLog = table('xp_log', {
  id: integer('id').primaryKey({ autoIncrement: true }), userId: integer('user_id').notNull(),
  amount: integer('amount').notNull(), reason: text('reason').notNull(), referenceId: text('reference_id'),
  createdAt: integer('created_at').notNull().default(sql.raw('(unixepoch())')),
}, (t) => ({ userDate: index('idx_xp_user_date').on(t.userId, t.createdAt) }));
// A unique reward row is the idempotency guard for first-pass XP.
export const exerciseRewards = table('exercise_rewards', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('user_id').notNull(),
  exerciseId: text('exercise_id').notNull(),
  xpAwarded: integer('xp_awarded').notNull().default(10),
  createdAt: integer('created_at').notNull().default(sql.raw('(unixepoch())')),
}, (t) => ({ userExercise: uniqueIndex('uq_reward_user_exercise').on(t.userId, t.exerciseId) }));
// Preserve XP earned before the reward ledger was introduced.
export const xpBaselines = table('xp_baselines', {
  userId: integer('user_id').primaryKey(),
  baseXp: integer('base_xp').notNull(),
  createdAt: integer('created_at').notNull().default(sql.raw('(unixepoch())')),
});
export const streaks = table('streaks', {
  userId: integer('user_id').primaryKey(), currentDays: integer('current_days').notNull().default(0),
  bestDays: integer('best_days').notNull().default(0), lastStudyDate: text('last_study_date'),
});
export const badges = table('badges', {
  id: integer('id').primaryKey({ autoIncrement: true }), userId: integer('user_id').notNull(),
  badgeKey: text('badge_key').notNull(), earnedAt: integer('earned_at').notNull().default(sql.raw('(unixepoch())')),
}, (t) => ({ userBadge: uniqueIndex('uq_badge_user_key').on(t.userId, t.badgeKey) }));
