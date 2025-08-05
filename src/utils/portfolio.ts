import {
  CryptoHolding,
  Transaction,
  PortfolioSummary,
} from "../types/portfolio";

export const updateHoldingsAfterTransaction = (
  holdings: CryptoHolding[],
  transaction: Transaction
): CryptoHolding[] => {
  const existingHolding = holdings.find((h) => h.symbol === transaction.symbol);

  if (!existingHolding) {
    // New holding
    if (transaction.type === "buy") {
      const newHolding: CryptoHolding = {
        id: Date.now().toString(),
        symbol: transaction.symbol,
        name: transaction.symbol,
        quantity: transaction.quantity,
        averagePrice: transaction.price,
        currentPrice: transaction.price,
        totalCost: transaction.total + transaction.fee,
        currentValue: transaction.quantity * transaction.price,
        unrealizedPnL: 0,
        unrealizedPnLPercent: 0,
      };
      return [...holdings, newHolding];
    }
    return holdings;
  }

  // Update existing holding
  return holdings
    .map((holding) => {
      if (holding.symbol === transaction.symbol) {
        if (transaction.type === "buy") {
          const newQuantity = holding.quantity + transaction.quantity;
          const newTotalCost =
            holding.totalCost + transaction.total + transaction.fee;
          const newAveragePrice = newTotalCost / newQuantity;

          return {
            ...holding,
            quantity: newQuantity,
            averagePrice: newAveragePrice,
            totalCost: newTotalCost,
            currentValue: newQuantity * holding.currentPrice,
            unrealizedPnL: newQuantity * holding.currentPrice - newTotalCost,
            unrealizedPnLPercent:
              ((newQuantity * holding.currentPrice - newTotalCost) /
                newTotalCost) *
              100,
          };
        } else {
          // Sell
          const newQuantity = holding.quantity - transaction.quantity;
          const newTotalCost =
            holding.totalCost * (newQuantity / holding.quantity);

          return {
            ...holding,
            quantity: newQuantity,
            totalCost: newTotalCost,
            currentValue: newQuantity * holding.currentPrice,
            unrealizedPnL: newQuantity * holding.currentPrice - newTotalCost,
            unrealizedPnLPercent:
              newTotalCost > 0
                ? ((newQuantity * holding.currentPrice - newTotalCost) /
                    newTotalCost) *
                  100
                : 0,
          };
        }
      }
      return holding;
    })
    .filter((holding) => holding.quantity > 0);
};

export const calculatePortfolioSummary = (
  holdings: CryptoHolding[]
): PortfolioSummary => {
  const totalValue = holdings.reduce(
    (sum, holding) => sum + holding.currentValue,
    0
  );
  const totalCost = holdings.reduce(
    (sum, holding) => sum + holding.totalCost,
    0
  );
  const totalUnrealizedPnL = totalValue - totalCost;
  const totalUnrealizedPnLPercent =
    totalCost > 0 ? (totalUnrealizedPnL / totalCost) * 100 : 0;

  return {
    totalValue,
    totalCost,
    totalUnrealizedPnL,
    totalUnrealizedPnLPercent,
  };
};

export const updateCryptoPrice = (
  holdings: CryptoHolding[],
  symbol: string,
  price: number
): CryptoHolding[] => {
  return holdings.map((holding) =>
    holding.symbol === symbol
      ? {
          ...holding,
          currentPrice: price,
          currentValue: holding.quantity * price,
          unrealizedPnL: holding.quantity * price - holding.totalCost,
          unrealizedPnLPercent:
            ((holding.quantity * price - holding.totalCost) /
              holding.totalCost) *
            100,
        }
      : holding
  );
};
