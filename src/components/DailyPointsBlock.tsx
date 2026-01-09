'use client';

import { calculateDailyPoints, formatPoints } from '@/utils/dailyPoints';

export default function DailyPointsBlock() {
  const points = calculateDailyPoints();
  const formattedPoints = formatPoints(points);

  return (
    <div className="bg-white rounded-xl p-4 h-full">
      <p className="text-xs text-gray-500 mb-1">Daily Points</p>
      <p className="text-xl font-semibold text-black">{formattedPoints}</p>
    </div>
  );
}
