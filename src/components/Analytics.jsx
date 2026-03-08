import { useState } from "react";
import { useStore, fmt } from "../store/store";
import { today } from "../store/extendedReducer";
import { Icon } from "./Icon";
import { SimpleChart, DailyTrendChart, StatCard } from "./Charts";
import { ExportService } from "../utils/export";

export function Analytics() {
  const { state } = useStore();
  const [period, setPeriod] = useState("today");

  const todaySales = state.sales.filter(s => s.date === today());
  const monthSales = state.sales.filter(s => s.date.startsWith(today().slice(0, 7)));
  const weekSales = state.sales.filter(s => {
    const d = new Date(s.date);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return d >= weekAgo;
  });

  const active = period === "today" ? todaySales : period === "week" ? weekSales : monthSales;

  const totalProfit = active.reduce((a, s) => a + s.profit, 0);
  const totalRevenue = active.reduce((a, s) => a + s.total, 0);
  const totalQty = active.reduce((a, s) => a + s.qty, 0);
  const totalExpenses = state.expenses.filter(e => 
    period === "today" ? e.date === today() :
    period === "week" ? new Date(e.date) >= new Date(new Date().setDate(new Date().getDate() - 7)) :
    e.date.startsWith(today().slice(0, 7))
  ).reduce((a, e) => a + e.amount, 0);

  const netProfit = totalProfit - totalExpenses;

  const byProduct = active.reduce((acc, s) => {
    const existing = acc.find(p => p.name === s.productName);
    if (existing) {
      existing.qty += s.qty;
      existing.profit += s.profit;
      existing.total += s.total;
    } else {
      acc.push({ name: s.productName, qty: s.qty, profit: s.profit, total: s.total });
    }
    return acc;
  }, []).sort((a, b) => b.profit - a.profit);

  const handleExport = (format) => {
    if (format === 'csv') {
      ExportService.exportToCSV(
        active.map(s => ({
          "Mahsulot": s.productName,
          "Miqdor": s.qty,
          "Jami": s.total,
          "Foyda": s.profit,
          "Sana": s.date,
        })),
        `sotuvlar_${new Date().toISOString().split('T')[0]}.csv`
      );
    } else if (format === 'json') {
      ExportService.exportToJSON(
        { sales: active, summary: { totalRevenue, totalProfit, totalQty } },
        `sotuvlar_${new Date().toISOString().split('T')[0]}.json`
      );
    } else if (format === 'pdf') {
      const html = ExportService.generateSalesReport(active, fmt);
      ExportService.exportToPDF(html, `sotuvlar_${new Date().toISOString().split('T')[0]}.pdf`);
    }
  };

  return (
    <div className="space-y-5">
      <h2 className="text-lg font-black text-stone-800">Analitika & Hisobotlar</h2>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {[
          { k: "today", l: "📅 Bugun" },
          { k: "week", l: "📊 Haftalik" },
          { k: "month", l: "📆 Bu oy" }
        ].map(p => (
          <button key={p.k} onClick={() => setPeriod(p.k)}
            className={`px-4 py-2 rounded-xl text-sm font-black whitespace-nowrap transition-all ${
              period === p.k
                ? "bg-amber-500 text-white shadow-md"
                : "bg-white text-stone-600 border border-stone-100"
            }`}>
            {p.l}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <StatCard label="Jami Aylanma" value={fmt(totalRevenue)} icon="cart" color="amber" />
        <StatCard label="Sof Foyda" value={fmt(totalProfit)} icon="chart" color="emerald" />
        <StatCard label="Xarajatlar" value={fmt(totalExpenses)} icon="trash" color="red" />
        <StatCard label="Sof Foyda (Xarajat bilan)" value={fmt(netProfit)} icon="check" color={netProfit >= 0 ? "emerald" : "red"} />
      </div>

      {state.sales.length > 0 && <DailyTrendChart sales={state.sales} fmt={fmt} />}

      {byProduct.length > 0 && (
        <SimpleChart
          data={byProduct.map(p => ({ label: p.name, value: p.profit }))}
          title="Mahsulot bo'ylab Foyda"
        />
      )}

      <div className="bg-white rounded-2xl p-4 border border-stone-100 shadow-sm space-y-3">
        <h3 className="font-black text-stone-800">Eksport qilish</h3>
        <div className="flex gap-2">
          <button onClick={() => handleExport('csv')}
            className="flex-1 bg-blue-500 text-white font-black py-2.5 rounded-xl hover:bg-blue-600 active:scale-95 transition-transform">
            📄 CSV
          </button>
          <button onClick={() => handleExport('json')}
            className="flex-1 bg-green-500 text-white font-black py-2.5 rounded-xl hover:bg-green-600 active:scale-95 transition-transform">
            📦 JSON
          </button>
          <button onClick={() => handleExport('pdf')}
            className="flex-1 bg-red-500 text-white font-black py-2.5 rounded-xl hover:bg-red-600 active:scale-95 transition-transform">
            📄 PDF
          </button>
        </div>
      </div>
    </div>
  );
}
