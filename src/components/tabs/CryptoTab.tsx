import React, { useState } from "react";
import { usePortfolioStore } from "../../hooks/usePortfolioStore";
import { calculatePortfolioSummary } from "../../utils/portfolio";
import { SummaryCards } from "../ui/SummaryCards";
import { HoldingsTable } from "../ui/HoldingsTable";
import { AddTransactionModal } from "../modals/AddTransactionModal";

export const CryptoTab: React.FC = () => {
  const { cryptoHoldings, addTransaction } = usePortfolioStore();
  const [showAddModal, setShowAddModal] = useState(false);

  const portfolioSummary = calculatePortfolioSummary(cryptoHoldings);

  return (
    <div className="space-y-6">
      <SummaryCards summary={portfolioSummary} />

      <HoldingsTable
        holdings={cryptoHoldings}
        onAddTransaction={() => setShowAddModal(true)}
      />

      <AddTransactionModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={addTransaction}
      />
    </div>
  );
};
