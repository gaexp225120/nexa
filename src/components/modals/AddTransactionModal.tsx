import React, { useState } from "react";
import { Transaction, TransactionFormData } from "../../types/portfolio";
import { TRADING_PLATFORMS } from "../../constants";

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (transaction: Omit<Transaction, "id">) => void;
}

const initialFormData: TransactionFormData = {
  type: "buy",
  symbol: "",
  quantity: "",
  price: "",
  fee: "",
  platform: "Binance",
  date: new Date().toISOString().split("T")[0],
};

export const AddTransactionModal: React.FC<AddTransactionModalProps> = ({
  isOpen,
  onClose,
  onAdd,
}) => {
  const [formData, setFormData] =
    useState<TransactionFormData>(initialFormData);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const quantity = parseFloat(formData.quantity);
    const price = parseFloat(formData.price);
    const fee = parseFloat(formData.fee) || 0;

    onAdd({
      type: formData.type,
      symbol: formData.symbol.toUpperCase(),
      quantity,
      price,
      total: quantity * price,
      fee,
      platform: formData.platform,
      date: formData.date,
    });

    setFormData(initialFormData);
    onClose();
  };

  const handleInputChange = (
    field: keyof TransactionFormData,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  if (!isOpen) return null;
  console.log("formData.type:", formData.type);
  console.log("買入按鈕應該是綠色:", formData.type === "buy");
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-gray-900 rounded-2xl p-6 w-full max-w-md mx-4 border border-gray-800">
        <h3 className="text-xl font-semibold text-white mb-6">新增交易記錄</h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => handleInputChange("type", "buy")}
              className={`flex-1 py-3 rounded-xl font-medium transition-all duration-200 ${
                formData.type === "buy"
                  ? "bg-green-600 text-white shadow-lg"
                  : "bg-gray-800 text-gray-300 hover:bg-green-700 hover:text-white"
              }`}
            >
              買入
            </button>
            <button
              type="button"
              onClick={() => handleInputChange("type", "sell")}
              className={`flex-1 py-3 rounded-xl font-medium transition-all duration-200 ${
                formData.type === "sell"
                  ? "bg-red-600 text-white shadow-lg"
                  : "bg-gray-800 text-gray-300 hover:bg-red-700 hover:text-white"
              }`}
            >
              賣出
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              幣種
            </label>
            <input
              type="text"
              value={formData.symbol}
              onChange={(e) => handleInputChange("symbol", e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="BTC, ETH..."
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              數量
            </label>
            <input
              type="number"
              step="any"
              value={formData.quantity}
              onChange={(e) => handleInputChange("quantity", e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="0.00"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              價格 (USD)
            </label>
            <input
              type="number"
              step="any"
              value={formData.price}
              onChange={(e) => handleInputChange("price", e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="0.00"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              手續費 (USD)
            </label>
            <input
              type="number"
              step="any"
              value={formData.fee}
              onChange={(e) => handleInputChange("fee", e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="0.00"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              交易平台
            </label>
            <select
              value={formData.platform}
              onChange={(e) => handleInputChange("platform", e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {TRADING_PLATFORMS.map((platform) => (
                <option key={platform} value={platform}>
                  {platform}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              日期
            </label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => handleInputChange("date", e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 bg-gray-800 text-gray-300 rounded-xl font-medium hover:bg-gray-700 transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
            >
              新增
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
