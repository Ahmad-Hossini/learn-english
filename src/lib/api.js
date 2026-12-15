export function callEndpoint(name, input = {}) {
  return new Promise((resolve, reject) => {
    const serverless = window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.Serverless;
    if (!serverless || !serverless.call) return reject(new Error('Open this app inside Telegram to sync your progress.'));
    serverless.call(name, input, (error, result) => {
      if (error) reject(new Error(error.message || 'Telegram Serverless request failed.'));
      else resolve(result);
    });
  });
}
export function telegramUser() {
  const app = window.Telegram && window.Telegram.WebApp;
  return app && app.initDataUnsafe ? app.initDataUnsafe.user : null;
}
