import { useState } from "react";
import { useStore, fmt } from "../store/store";
import { today } from "../store/extendedReducer";
import { Icon } from "./Icon";

export function Reports() {
  const { state } = useStore();
  const [tab, setTab] = useState("today");

  const todaySales = state.sales.filter(s => s.date === today());
  const monthSales = state.sales.filter(s => s.date.startsWith(today().slice(0, 7)));
  const active = tab === "today" ? todaySales : monthSales;

  const sumProfit  = arr => arr.reduce((a, s) => a + s.profit, 0);
  const sumRevenue = arr => arr.reduce((a, s) => a + s.total, 0);
  const sumQty     = arr => arr.reduce((a, s) => a + s.qty, 0);

  const byProduct = arr => {
    const map = {};
    arr.forEach(s => {
      if (!map[s.productName]) map[s.productName] = { name: s.productName, qty: 0, profit: 0, total: 0 };
      map[s.productName].qty    += s.qty;
      map[s.productName].profit += s.profit;
      map[s.productName].total  += s.total;
    });
    return Object.values(map).sort((a, b) => b.profit - a.profit);
  };

  const byProd = byProduct(active);
  const maxP   = byProd.length ? byProd[0].profit : 1;

  return (
    <div className="space-y-5">
      <h2 className="text-lg font-black text-stone-800">Hisobotlar</h2>

      <div className="flex bg-stone-100 rounded-2xl p-1 gap-1">
        {[{ k: "today", l: "📅 Bugun" }, { k: "month", l: "📆 Bu oy" }].map(t => (
          <button key={t.k} onClick={() => setTab(t.k)}
            className={`flex-1 py-3 rounded-xl text-sm font-black transition-all ${tab === t.k ? "bg-white text-amber-600 shadow-md" : "text-stone-500"}`}>
            {t.l}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 p-5 text-white shadow-lg">
          <p className="text-xs font-bold opacity-75">Jami aylanma</p>
          <p className="text-3xl font-black mt-0.5">{fmt(sumRevenue(active))}</p>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 p-4 text-white shadow-md">
          <p className="text-xs font-bold opacity-75">Sof foyda</p>
          <p className="text-xl font-black mt-0.5">{fmt(sumProfit(active))}</p>
        </div>
        <div className="rounded-2xl bg-white border border-stone-100 p-4 shadow-sm">
          <p className="text-xs font-bold text-stone-500">Jami dona</p>
          <p className="text-xl font-black text-stone-800 mt-0.5">{sumQty(active)} ta</p>
          <p className="text-xs text-stone-400 mt-0.5">{active.length} marta sotuv</p>
        </div>
      </div>

      {byProd.length > 0 && (
        <div>
          <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-3">Tovarlar reytingi 🏆</p>
          <div className="space-y-2">
            {byProd.map((p, i) => (
              <div key={p.name} className="bg-white rounded-2xl p-4 border border-stone-100 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2.5">
                    <span className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black ${
                      i === 0 ? "bg-amber-400 text-white" : i === 1 ? "bg-stone-300 text-stone-700" : "bg-amber-100 text-amber-700"
                    }`}>{i + 1}</span>
                    <span className="font-black text-stone-800">{p.name}</span>
                  </div>
                  <span className="font-black text-emerald-600 text-sm">{fmt(p.profit)}</span>
                </div>
                <div className="h-2.5 bg-stone-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-700"
                    style={{ width: `${(p.profit / maxP) * 100}%` }} />
                </div>
                <div className="flex justify-between mt-1.5 text-xs text-stone-400 font-semibold">
                  <span>{p.qty} dona sotildi</span>
                  <span>Aylanma: {fmt(p.total)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {active.length === 0 && (
        <div className="text-center py-16 text-stone-300">
          <Icon name="chart" cls="w-14 h-14 mx-auto mb-3" />
          <p className="font-bold text-stone-400">Ma'lumot topilmadi</p>
        </div>
      )}
    </div>
  );
}
