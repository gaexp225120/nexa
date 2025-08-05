import React from "react";
import { CryptoTab } from "../tabs/CryptoTab";
import { PlaceholderTab } from "../ui/PlaceholderTab";

interface MainContentRouterProps {
  activeTab: string;
}

export const MainContentRouter: React.FC<MainContentRouterProps> = ({
  activeTab,
}) => {
  switch (activeTab) {
    case "crypto":
      return <CryptoTab />;
    case "overview":
      return (
        <PlaceholderTab
          title="總覽儀表板"
          description="即將推出 - 顯示所有資產的總覽"
        />
      );
    case "analytics":
      return (
        <PlaceholderTab
          title="資產分析"
          description="即將推出 - 圖表化的資產配置和績效分析"
        />
      );
    case "stocks":
      return (
        <PlaceholderTab
          title="股票投資"
          description="即將推出 - 台股美股投資管理"
        />
      );
    case "history":
      return (
        <PlaceholderTab
          title="交易記錄"
          description="即將推出 - 統一的買賣歷史記錄"
        />
      );
    default:
      return <CryptoTab />;
  }
};
