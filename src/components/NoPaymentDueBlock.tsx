'use client';

import { getCurrentSeason } from '@/utils/dailyPoints';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';

export default function NoPaymentDueBlock() {
  const month = getCurrentSeason();

  return (
    <div className="bg-white rounded-xl p-4 h-full flex flex-col justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500 mb-1">No Payment Due</p>
        <p className="text-sm text-gray-400">You&apos;ve paid your</p>
        <p className="text-sm text-gray-400">{month} balance.</p>
      </div>
      <div className="flex justify-end mt-2">
        <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
          <FontAwesomeIcon icon={faCheck} className="text-xl text-black" />
        </div>
      </div>
    </div>
  );
}
