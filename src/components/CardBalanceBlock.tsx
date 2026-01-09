'use client';

interface CardBalanceBlockProps {
  balance: number;
  limit: number;
}

export default function CardBalanceBlock({ balance, limit }: CardBalanceBlockProps) {
  const available = limit - balance;

  return (
    <div className="bg-white rounded-xl p-4">
      <p className="text-xs text-gray-500 mb-1">Card Balance</p>
      <p className="text-3xl font-bold text-black">${balance.toFixed(2)}</p>
      <p className="text-xs text-gray-400">${available.toFixed(2)} Available</p>
    </div>
  );
}
