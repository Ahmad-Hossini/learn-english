// Telegram Serverless validates Mini App initData before invoking an endpoint.
// Keep this allowlist server-side; never expose it through frontend modules.
const OWNER_TELEGRAM_IDS = new Set([
  6822309164,
]);

export function isOwnerTelegramUser(telegramUser) {
  return Number.isSafeInteger(telegramUser?.id) && OWNER_TELEGRAM_IDS.has(telegramUser.id);
}
