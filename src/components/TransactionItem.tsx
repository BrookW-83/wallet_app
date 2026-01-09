'use client';

import Link from 'next/link';
import { Transaction } from '@/types/transaction';
import { formatTransactionDate } from '@/utils/dateUtils';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faApple
} from '@fortawesome/free-brands-svg-icons';
import {
  faCreditCard,
  faStore,
  faBullseye,
  faBox,
  faMugHot,
  faSimCard,
  faReceipt
} from '@fortawesome/free-solid-svg-icons';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';

const iconMap: Record<string, IconDefinition> = {
  'apple': faApple,
  'credit-card': faCreditCard,
  'store': faStore,
  'bullseye': faBullseye,
  'box': faBox,
  'mug-hot': faMugHot,
  'sim-card': faSimCard,
};

const bgColors = [
  'bg-gray-800',
  'bg-gradient-to-br from-pink-400 to-purple-500',
  'bg-blue-900',
  'bg-red-600',
  'bg-green-700',
  'bg-yellow-600',
];

interface TransactionItemProps {
  transaction: Transaction;
}

export default function TransactionItem({ transaction }: TransactionItemProps) {
  const icon = iconMap[transaction.icon] || faReceipt;
  const bgColor = transaction.type === 'payment'
    ? 'bg-gradient-to-br from-pink-400 to-purple-500'
    : bgColors[transaction.id % bgColors.length];

  const formattedDate = formatTransactionDate(transaction.date);
  const amountPrefix = transaction.type === 'payment' ? '+' : '';
  const amountDisplay = `${amountPrefix}$${transaction.amount.toFixed(2)}`;

  return (
    <Link href={`/transaction/${transaction.id}`} className="block">
      <div className="flex items-center py-3 border-b border-gray-100">
        <div className={`w-12 h-12 rounded-xl ${bgColor} flex items-center justify-center mr-3`}>
          <FontAwesomeIcon icon={icon} className="text-white text-lg" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center">
            <p className="font-semibold text-black text-base">{transaction.name}</p>
          </div>
          <p className="text-sm text-gray-500 truncate">
            {transaction.pending && <span>Pending - </span>}
            {transaction.description}
          </p>
          <p className="text-sm text-gray-400">
            {transaction.authorizedUser && <span>{transaction.authorizedUser} - </span>}
            {formattedDate}
          </p>
        </div>
        <div className="text-right ml-2">
          <p className="font-semibold text-black">
            {amountDisplay}
          </p>
          {transaction.pointsPercent && (
            <p className="text-sm text-gray-400">{transaction.pointsPercent}%</p>
          )}
        </div>
        <div className="ml-2">
          <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
