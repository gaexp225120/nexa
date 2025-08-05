import React from "react";
import { Wallet, BarChart3, TrendingUp, TrendingDown } from "lucide-react";
import { PortfolioSummary } from "../../types/portfolio";

interface SummaryCardsProps {
  summary: PortfolioSummary;
}

export const SummaryCards: React.FC<SummaryCardsProps> = ({ summary }) => {
  const {
    totalValue,
    totalCost,
    totalUnrealizedPnL,
    totalUnrealizedPnLPercent,
  } = summary;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-800">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400">總價值</p>
            <p className="text-2xl font-semibold text-white">
              ${totalValue.toFixed(2)}
            </p>
          </div>
          <Wallet className="text-blue-500" size={24} />
        </div>
      </div>

      <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-800">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400">總成本</p>
            <p className="text-2xl font-semibold text-white">
              ${totalCost.toFixed(2)}
            </p>
          </div>
          <BarChart3 className="text-gray-500" size={24} />
        </div>
      </div>

      <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-800">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400">未實現損益</p>
            <p
              className={`text-2xl font-semibold ${
                totalUnrealizedPnL >= 0 ? "text-green-400" : "text-red-400"
              }`}
            >
              ${totalUnrealizedPnL.toFixed(2)}
            </p>
          </div>
          {totalUnrealizedPnL >= 0 ? (
            <TrendingUp className="text-green-400" size={24} />
          ) : (
            <TrendingDown className="text-red-400" size={24} />
          )}
        </div>
      </div>

      <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-800">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400">報酬率</p>
            <p
              className={`text-2xl font-semibold ${
                totalUnrealizedPnLPercent >= 0
                  ? "text-green-400"
                  : "text-red-400"
              }`}
            >
              {totalUnrealizedPnLPercent.toFixed(2)}%
            </p>
          </div>
          {totalUnrealizedPnLPercent >= 0 ? (
            <TrendingUp className="text-green-400" size={24} />
          ) : (
            <TrendingDown className="text-red-400" size={24} />
          )}
        </div>
      </div>
    </div>
  );
};
