import { Wallet, BarChart3, PieChart, TrendingUp, History } from "lucide-react";

export const MENU_ITEMS = [
  { id: "crypto", label: "虛擬貨幣", icon: Wallet },
  { id: "overview", label: "總覽儀表板", icon: BarChart3 },
  { id: "analytics", label: "資產分析", icon: PieChart },
  { id: "stocks", label: "股票投資", icon: TrendingUp },
  { id: "history", label: "交易記錄", icon: History },
] as const;

export const TRADING_PLATFORMS = [
  "Binance",
  "Coinbase",
  "OKX",
  "Bybit",
  "其他",
] as const;

export const STORAGE_KEY = "portfolio-storage";
