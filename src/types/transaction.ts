export interface Transaction {
  id: number;
  type: 'payment' | 'credit';
  name: string;
  description: string;
  amount: number;
  date: string;
  pending: boolean;
  authorizedUser: string | null;
  icon: string;
  pointsPercent: number | null;
}

export interface WalletData {
  cardLimit: number;
  cardBalance: number;
  transactions: Transaction[];
}
