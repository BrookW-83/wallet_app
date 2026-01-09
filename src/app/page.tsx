'use client';

import CardBalanceBlock from '@/components/CardBalanceBlock';
import NoPaymentDueBlock from '@/components/NoPaymentDueBlock';
import DailyPointsBlock from '@/components/DailyPointsBlock';
import TransactionItem from '@/components/TransactionItem';
import walletData from '@/data/transactions.json';
import { WalletData } from '@/types/transaction';

export default function Home() {
  const data = walletData as WalletData;

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-md mx-auto min-h-screen">
        <div className="p-4">
          {/* 2x2 Grid: Card Balance, No Payment Due, Daily Points */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {/* Left Column */}
            <div className="flex flex-col gap-3">
              <CardBalanceBlock balance={data.cardBalance} limit={data.cardLimit} />
              <DailyPointsBlock />
            </div>
            {/* Right Column */}
            <NoPaymentDueBlock />
          </div>

          {/* Latest Transactions */}
          <div>
            <h2 className="text-xl font-bold text-black mb-4">Latest Transactions</h2>
            <div className="bg-white rounded-xl p-4">
              {data.transactions.slice(0, 10).map((transaction) => (
                <TransactionItem key={transaction.id} transaction={transaction} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
