const PERIOD_DAYS = Object.freeze({ '7d': 7, '30d': 30, '90d': 90 });

export function resolveAnalyticsWindow(period = '30d', now = Date.now()) {
  const key = Object.hasOwn(PERIOD_DAYS, period) ? period : '30d';
  const days = PERIOD_DAYS[key];
  const today = new Date(now);
  const end = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() + 1) / 1000;
  const start = end - days * 86400;
  return { period: key, days, start, end };
}

export function buildDailySeries(window, { users = [], active = [], completed = [] } = {}) {
  const byDate = (rows) => new Map(rows.map((row) => [row.date, Number(row.total) || 0]));
  const userCounts = byDate(users);
  const activeCounts = byDate(active);
  const completedCounts = byDate(completed);
  const firstDay = new Date(window.start * 1000);
  return Array.from({ length: window.days }, (_, index) => {
    const date = new Date(firstDay.getTime() + index * 86400000).toISOString().slice(0, 10);
    return {
      date,
      newUsers: userCounts.get(date) || 0,
      activeLearners: activeCounts.get(date) || 0,
      completedLessons: completedCounts.get(date) || 0,
    };
  });
}
