// Season start dates (month is 0-indexed)
const SEASONS = {
  spring: { month: 2, day: 1 },  // March 1
  summer: { month: 5, day: 1 },  // June 1
  autumn: { month: 8, day: 1 },  // September 1
  winter: { month: 11, day: 1 }, // December 1
};

function getSeasonStart(date: Date): Date {
  const year = date.getFullYear();
  const month = date.getMonth();

  if (month >= 11) {
    // December - winter starts Dec 1
    return new Date(year, 11, 1);
  } else if (month >= 8) {
    // Sep-Nov - autumn starts Sep 1
    return new Date(year, 8, 1);
  } else if (month >= 5) {
    // Jun-Aug - summer starts Jun 1
    return new Date(year, 5, 1);
  } else if (month >= 2) {
    // Mar-May - spring starts Mar 1
    return new Date(year, 2, 1);
  } else {
    // Jan-Feb - winter started Dec 1 of previous year
    return new Date(year - 1, 11, 1);
  }
}

function getDayOfSeason(date: Date): number {
  const seasonStart = getSeasonStart(date);
  const diffTime = date.getTime() - seasonStart.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  return diffDays + 1; // Day 1 is the first day
}

export function calculateDailyPoints(date: Date = new Date()): number {
  const dayOfSeason = getDayOfSeason(date);

  if (dayOfSeason === 1) {
    return 2;
  } else if (dayOfSeason === 2) {
    return 3;
  } else {
    // For day 3+: 100% of (day-2) + 60% of (day-1)
    // We need to calculate recursively or iteratively
    const points: number[] = [2, 3];

    for (let i = 2; i < dayOfSeason; i++) {
      const newPoints = points[i - 2] + 0.6 * points[i - 1];
      points.push(Math.round(newPoints));
    }

    return points[dayOfSeason - 1];
  }
}

export function formatPoints(points: number): string {
  if (points >= 1000) {
    return Math.round(points / 1000) + 'K';
  }
  return points.toString();
}

export function getCurrentSeason(date: Date = new Date()): string {
  const month = date.getMonth();

  if (month >= 11 || month < 2) {
    return 'December';
  } else if (month >= 8) {
    return 'September';
  } else if (month >= 5) {
    return 'June';
  } else {
    return 'March';
  }
}
