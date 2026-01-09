'use client';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';

export default function CheckmarkBlock() {
  return (
    <div className="bg-gray-100 rounded-xl p-4 h-full flex items-center justify-center">
      <FontAwesomeIcon icon={faCheck} className="text-3xl text-black" />
    </div>
  );
}
