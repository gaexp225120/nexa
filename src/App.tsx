import { useState, useEffect } from "react";
import { Menu } from "lucide-react";
import { Sidebar, MainContentRouter } from "./components";

const App = () => {
  const [activeTab, setActiveTab] = useState("crypto");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // 檢測螢幕尺寸變化
  useEffect(() => {
    const handleResize = () => {
      // md breakpoint 是 768px
      if (window.innerWidth >= 768) {
        setIsSidebarOpen(true); // 桌面版預設展開
      } else {
        setIsSidebarOpen(false); // 手機版預設收起
      }
    };

    handleResize(); // 初始化檢查
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="min-h-screen min-w-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
      <div className="flex h-screen relative">
        {/* 漢堡選單按鈕 - 固定在左上角，給其他內容留出空間 */}
        <div className="fixed top-4 left-4 z-50 md:hidden">
          <button
            onClick={toggleSidebar}
            className="backdrop-blur-sm border border-gray-700 rounded-lg text-white hover:bg-gray-800 transition-colors"
            aria-label="Toggle menu"
          >
            <Menu size={20} />
          </button>
        </div>

        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isOpen={isSidebarOpen}
          onClose={closeSidebar}
        />

        {/* 遮罩層 - 只在小螢幕且側邊欄開啟時顯示 */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
            onClick={closeSidebar}
          />
        )}

        <main className="flex-1 overflow-auto w-full">
          <div className="p-8 pt-16 md:pt-8">
            <MainContentRouter activeTab={activeTab} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
