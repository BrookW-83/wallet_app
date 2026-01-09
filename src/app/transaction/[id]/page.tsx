'use client';

import { useParams, useRouter } from 'next/navigation';
import walletData from '@/data/transactions.json';
import { WalletData } from '@/types/transaction';
import { formatDetailDate } from '@/utils/dateUtils';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft } from '@fortawesome/free-solid-svg-icons';

export default function TransactionDetail() {
  const params = useParams();
  const router = useRouter();
  const data = walletData as WalletData;

  const transactionId = parseInt(params.id as string);
  const transaction = data.transactions.find(t => t.id === transactionId);

  if (!transaction) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p>Transaction not found</p>
      </div>
    );
  }

  const status = transaction.pending ? 'Pending' : 'Approved';
  const cardName = 'RBC Bank Debit Card';

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-md mx-auto bg-white min-h-screen relative">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="absolute top-4 left-4 text-blue-500 p-2"
        >
          <FontAwesomeIcon icon={faChevronLeft} className="text-xl" />
        </button>

        {/* Amount Section */}
        <div className="pt-16 pb-8 text-center">
          <p className="text-5xl font-bold text-black mb-2">
            ${transaction.amount.toFixed(2)}
          </p>
          <p className="text-gray-400">{transaction.name}</p>
          <p className="text-gray-400">{formatDetailDate(transaction.date)}</p>
        </div>

        {/* Details Card */}
        <div className="mx-4 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <p className="font-semibold text-black">Status: {status}</p>
            <p className="text-gray-400 text-sm">{cardName}</p>
          </div>
          <div className="p-4 flex justify-between items-center">
            <p className="text-black">Total</p>
            <p className="font-semibold text-black">${transaction.amount.toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
