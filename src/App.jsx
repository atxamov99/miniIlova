import { useReducer, useState, useEffect } from "react";
import { StoreContext } from "./store/store";
import { initialState, extendedReducer } from "./store/extendedReducer";
import { NAV } from "./constants";
import { Dashboard } from "./components/Dashboard";
import { Products } from "./components/Products";
import { Sales } from "./components/Sales";
import { Expenses } from "./components/Expenses";
import { Analytics } from "./components/Analytics";
import { Settings } from "./components/Settings";
import { Reports } from "./components/Reports";
import { Icon } from "./components/Icon";
import { NotificationContainer, useNotification } from "./components/Notification";
import { StorageService } from "./utils/storage";

export default function App() {
  const savedState = StorageService.loadState();
  const [state, dispatch] = useReducer(extendedReducer, savedState || initialState);
  const [page, setPage] = useState("home");
  const { notifications, notify } = useNotification();

  // Save state to localStorage
  useEffect(() => {
    StorageService.saveState(state);
  }, [state]);

  // Check for low stock
  useEffect(() => {
    const lowStock = state.products.filter(p => p.qty <= 5 && p.qty > 0);
    if (lowStock.length > 0 && page === "home") {
      notify(`${lowStock.length} ta mahsulot tugayotgan!`, "warning", 5000);
    }
  }, [state.products, page, notify]);

  const PAGES = { 
    home: <Dashboard />, 
    products: <Products />, 
    sales: <Sales />, 
    expenses: <Expenses />,
    analytics: <Analytics />,
    settings: <Settings />,
    reports: <Reports /> 
  };

  const darkMode = state.theme === "dark";

  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      <NotificationContainer notifications={notifications} />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@500;600;700;800;900&display=swap');
        * { font-family: 'Nunito', sans-serif; box-sizing: border-box; }
        @keyframes slideUp { from { transform: translateY(40px); opacity: 0 } to { transform: translateY(0); opacity: 1 } }
        ::-webkit-scrollbar { display: none; }
        input[type=number]::-webkit-inner-spin-button, input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; }
        body { background: ${darkMode ? '#1f2937' : '#f5f5f4'}; }
      `}</style>

      <div className={`${darkMode ? 'bg-gray-900 text-white' : 'bg-stone-50'} min-h-screen flex flex-col`} style={{ maxWidth: 430, margin: "0 auto", position: "relative" }}>
        {/* Header */}
        <div className={`sticky top-0 z-40 ${darkMode ? 'bg-gray-800/95' : 'bg-white/95'} backdrop-blur-md ${darkMode ? 'border-gray-700' : 'border-stone-100'} border-b px-5 py-3.5 flex items-center justify-between shadow-sm`}>
          <div>
            <p className={`text-2xs ${darkMode ? 'text-amber-400' : 'text-amber-500'} font-black tracking-[0.2em] uppercase text-xs`}>SAVDO</p>
            <p className={`font-black ${darkMode ? 'text-white' : 'text-stone-800'} text-base leading-tight`}>{NAV.find(n => n.key === page)?.label}</p>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-md">
            <span className="text-white font-black text-base">S</span>
          </div>
        </div>

        {/* Content */}
        <div className={`flex-1 overflow-y-auto px-4 pt-5 pb-28 ${darkMode ? 'bg-gray-900' : 'bg-stone-50'}`}>
          {PAGES[page]}
        </div>

        {/* Bottom nav */}
        <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center">
          <div className={`w-full ${darkMode ? 'bg-gray-800/95 border-gray-700' : 'bg-white/95 border-stone-100'} backdrop-blur-md border-t px-2 py-2 shadow-2xl`} style={{ maxWidth: 430 }}>
            <div className="flex items-center justify-around overflow-x-auto">
              {NAV.map(n => (
                <button key={n.key} onClick={() => setPage(n.key)}
                  className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-2xl transition-all active:scale-90 whitespace-nowrap ${page === n.key ? "text-amber-600" : darkMode ? "text-gray-400" : "text-stone-400"}`}>
                  <div className={`p-2 rounded-xl transition-all ${page === n.key ? "bg-amber-100" : ""}`}>
                    <Icon name={n.icon} cls="w-4 h-4" />
                  </div>
                  <span className={`text-xs font-black ${page === n.key ? "text-amber-600" : darkMode ? "text-gray-400" : "text-stone-400"}`}>{n.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </StoreContext.Provider>
  );
}

