import React from "react";
import { MENU_ITEMS } from "../../constants";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  isOpen,
  onClose,
}) => {
  const handleMenuItemClick = (itemId: string) => {
    setActiveTab(itemId);
    // 在小螢幕上點擊選單項目後自動關閉側邊欄
    if (window.innerWidth < 768) {
      onClose();
    }
  };

  return (
    <>
      {/* 側邊欄 */}
      <div
        className={`w-64 bg-gray-900/95 backdrop-blur-xl border-r border-gray-800 flex flex-col shrink-0 transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"} 
          md:translate-x-0 md:relative
          fixed left-0 top-0 h-full z-50 md:h-auto
        `}
      >
        {/* 標題區域 */}
        <div className="p-6 border-b border-gray-800">
          <h1 className="text-xl font-semibold text-white">Portfolio</h1>
        </div>

        {/* 導航選單 */}
        <nav className="flex-1 p-4 space-y-2">
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => handleMenuItemClick(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200 ${
                  activeTab === item.id
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </>
  );
};
