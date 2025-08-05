import { CryptoHolding, Transaction } from "../types/portfolio";
import { STORAGE_KEY } from "../constants";

export interface StorageData {
  cryptoHoldings: CryptoHolding[];
  transactions: Transaction[];
  lastModified?: string;
  version?: string;
}

export const saveToStorage = async (data: StorageData): Promise<void> => {
  try {
    // 添加元數據
    const dataWithMetadata: StorageData = {
      ...data,
      lastModified: new Date().toISOString(),
      version: "1.0.0",
    };

    // 儲存到 localStorage（過渡期方案）
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataWithMetadata));

    console.log("✅ 資料已儲存到 localStorage");
  } catch (error) {
    console.error("Failed to save to localStorage:", error);
  }
};

export const loadFromStorage = (): StorageData => {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      return {
        cryptoHoldings: parsedData.cryptoHoldings || [],
        transactions: parsedData.transactions || [],
        lastModified: parsedData.lastModified,
        version: parsedData.version,
      };
    }
  } catch (error) {
    console.error("Failed to load from localStorage:", error);
  }

  return {
    cryptoHoldings: [],
    transactions: [],
  };
};

// 清除所有資料
export const clearStorage = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    console.log("✅ 本地資料已清除");
  } catch (error) {
    console.error("Failed to clear storage:", error);
  }
};
