export interface CryptoHolding {
  id: string;
  symbol: string;
  name: string;
  quantity: number;
  averagePrice: number;
  currentPrice: number;
  totalCost: number;
  currentValue: number;
  unrealizedPnL: number;
  unrealizedPnLPercent: number;
}

export interface Transaction {
  id: string;
  type: "buy" | "sell";
  symbol: string;
  quantity: number;
  price: number;
  total: number;
  fee: number;
  date: string;
  platform: string;
}

export type TransactionFormData = {
  type: "buy" | "sell";
  symbol: string;
  quantity: string;
  price: string;
  fee: string;
  platform: string;
  date: string;
};

export interface PortfolioSummary {
  totalValue: number;
  totalCost: number;
  totalUnrealizedPnL: number;
  totalUnrealizedPnLPercent: number;
}
