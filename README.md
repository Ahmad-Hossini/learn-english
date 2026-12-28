# Learn English

A mobile-first English-learning Telegram Mini App. It teaches sentence patterns and contextual vocabulary through short lessons, practice, corrective feedback, spaced review, and measurable progress.

## Architecture

- Frontend: React + Vite, JavaScript ES modules.
- Hosting: Telegram Serverless static hosting at the app URL printed by tgcloud push.
- Backend: tgcloud endpoints called through Telegram.WebApp.Serverless.call.
- Database: Telegram Serverless built-in SQLite declared in tgcloud/schema.js.
- Learning engine: deterministic JavaScript rules; no AI APIs, VPS, or external application server.
- Identity: server-verified ctx.initData.user. Client-submitted user IDs and scores are never trusted.

Lesson content and answer keys live in tgcloud/lib/content.js. getLessons returns public lesson data without answer keys. Scoring is performed on the server.

## MVP included

- Four Pre-A1 foundation lessons and six A1 lessons, with a seven-stage guided learning experience.
- Home dashboard, level selector, learning path, lesson view and exercises.
- Server-side answer checking, mistake tracking, XP, streaks and first-lesson badge.
- Mistake review, progress view, profile and language/daily-goal settings.
- Telegram theme variables, responsive layout and English/Persian interface.
- SQLite schema for users, lesson and exercise catalogues, progress, attempts, mistakes, XP, streaks and badges.

Current authored content includes 4 PRE-A1 and 6 A1 lessons. A2-C2 are future curriculum targets and must remain unavailable until their content, audio, assessments, progression rules and tests pass the publication gates in `PREMIUM_PRODUCT_DIRECTION.md`. Weekly leaderboard, reminders and a validated placement test remain future increments.

## Local setup

Requirements: Node.js 20.19+ (or a compatible current LTS), npm, and a Telegram bot with Serverless enabled in @BotFather.

    npm install
    npm run check
    npm test
    npm run dev

Open the local Vite URL to inspect the interface. Backend calls require launching the deployed Mini App from Telegram.

## Deploy to Telegram Serverless

1. Open @BotFather, select your bot, open Serverless and enable it.
2. In Serverless, open CLI Access and copy the CLI access token. This is separate from the Bot API token.
3. In the project folder, authenticate with: npx tgcloud login
4. Install dependencies and build: npm install && npm run build
5. Deploy modules and static files: npx tgcloud push
6. Review and apply the SQLite migration: npx tgcloud migrate
7. Copy the exact URL printed by push. It has the form https://app<app_id>.tgcloud.ai/
8. In @BotFather, set that URL as the bot's Main Mini App URL.
9. Launch the Mini App in Telegram and complete an A1 exercise.

For future releases, npm run deploy builds and pushes the project. Run npx tgcloud migrate only when a schema change is pending and review the migration plan first.

## Platform constraints

- Only JavaScript modules in tgcloud/schema.js, tgcloud/lib, tgcloud/endpoints, tgcloud/handlers and tgcloud/tasks are deployed as runtime code.
- The frontend build is uploaded from dist because tgcloud.jsonc declares that static source.
- Runtime modules cannot import npm packages or files outside tgcloud. Vite dependencies are build-time only.
- Telegram Serverless SQLite does not enforce foreign keys; relationships are validated in application code.
- Code deployment and database migration are separate operations. Push does not apply schema changes.
- Never commit CLI credentials or the .tgcloud folder.
