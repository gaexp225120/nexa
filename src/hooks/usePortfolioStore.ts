import { useState, useEffect } from "react";
import { CryptoHolding, Transaction } from "../types/portfolio";
import {
  updateHoldingsAfterTransaction,
  updateCryptoPrice,
} from "../utils/portfolio";
import { saveToStorage, loadFromStorage } from "../utils/storage";

export const usePortfolioStore = () => {
  const [cryptoHoldings, setCryptoHoldings] = useState<CryptoHolding[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const { cryptoHoldings: savedHoldings, transactions: savedTransactions } =
      loadFromStorage();
    setCryptoHoldings(savedHoldings);
    setTransactions(savedTransactions);
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    const dataToSave = {
      cryptoHoldings,
      transactions,
    };
    saveToStorage(dataToSave);
  }, [cryptoHoldings, transactions]);

  const addTransaction = (transaction: Omit<Transaction, "id">) => {
    const newTransaction = {
      ...transaction,
      id: Date.now().toString(),
    };

    setTransactions((prev) => [...prev, newTransaction]);
    setCryptoHoldings((prev) =>
      updateHoldingsAfterTransaction(prev, newTransaction)
    );
  };

  const updateCryptoPriceHandler = (symbol: string, price: number) => {
    setCryptoHoldings((prev) => updateCryptoPrice(prev, symbol, price));
  };

  return {
    cryptoHoldings,
    transactions,
    addTransaction,
    updateCryptoPrice: updateCryptoPriceHandler,
  };
};
