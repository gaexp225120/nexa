import React from "react";
import { Plus, Wallet } from "lucide-react";
import { CryptoHolding } from "../../types/portfolio";

interface HoldingsTableProps {
  holdings: CryptoHolding[];
  onAddTransaction: () => void;
}

export const HoldingsTable: React.FC<HoldingsTableProps> = ({
  holdings,
  onAddTransaction,
}) => {
  return (
    <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-800">
      <div className="p-6 border-b border-gray-800 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">持倉列表</h2>
        <button
          onClick={onAddTransaction}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition-colors"
        >
          <Plus size={16} />
          新增交易
        </button>
      </div>

      {holdings.length === 0 ? (
        <div className="p-12 text-center text-gray-400">
          <Wallet size={48} className="mx-auto mb-4 opacity-50" />
          <p>尚未有任何持倉</p>
          <p className="text-sm mt-2">點擊上方按鈕開始記錄您的投資</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="text-left p-4 text-gray-300 font-medium">
                  幣種
                </th>
                <th className="text-right p-4 text-gray-300 font-medium">
                  數量
                </th>
                <th className="text-right p-4 text-gray-300 font-medium">
                  平均成本
                </th>
                <th className="text-right p-4 text-gray-300 font-medium">
                  當前價格
                </th>
                <th className="text-right p-4 text-gray-300 font-medium">
                  總成本
                </th>
                <th className="text-right p-4 text-gray-300 font-medium">
                  市值
                </th>
                <th className="text-right p-4 text-gray-300 font-medium">
                  未實現損益
                </th>
              </tr>
            </thead>
            <tbody>
              {holdings.map((holding) => (
                <tr
                  key={holding.id}
                  className="border-b border-gray-800/50 hover:bg-gray-800/30"
                >
                  <td className="p-4">
                    <div>
                      <div className="font-semibold text-white">
                        {holding.symbol}
                      </div>
                      <div className="text-sm text-gray-400">
                        {holding.name}
                      </div>
                    </div>
                  </td>
                  <td className="text-right p-4 text-white">
                    {holding.quantity.toFixed(6)}
                  </td>
                  <td className="text-right p-4 text-white">
                    ${holding.averagePrice.toFixed(2)}
                  </td>
                  <td className="text-right p-4 text-white">
                    ${holding.currentPrice.toFixed(2)}
                  </td>
                  <td className="text-right p-4 text-white">
                    ${holding.totalCost.toFixed(2)}
                  </td>
                  <td className="text-right p-4 text-white">
                    ${holding.currentValue.toFixed(2)}
                  </td>
                  <td className="text-right p-4">
                    <div
                      className={
                        holding.unrealizedPnL >= 0
                          ? "text-green-400"
                          : "text-red-400"
                      }
                    >
                      <div className="font-medium">
                        ${holding.unrealizedPnL.toFixed(2)}
                      </div>
                      <div className="text-sm">
                        ({holding.unrealizedPnLPercent.toFixed(2)}%)
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
