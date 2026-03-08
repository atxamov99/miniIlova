import { useStore, fmt } from "../store/store";
import { today } from "../store/extendedReducer";
import { Icon } from "./Icon";

export function Dashboard() {
  const { state } = useStore();
  const todaySales = state.sales.filter(s => s.date === today());
  const todayProfit  = todaySales.reduce((a, s) => a + s.profit, 0);
  const todayRevenue = todaySales.reduce((a, s) => a + s.total, 0);
  const lowStock = state.products.filter(p => p.qty <= 5);

  const cards = [
    { label: "Bugungi sotuv",  value: fmt(todayRevenue), bg: "from-amber-500 to-orange-500",  icon: "cart"  },
    { label: "Bugungi foyda",  value: fmt(todayProfit),  bg: "from-emerald-500 to-green-600", icon: "chart" },
    { label: "Jami mahsulot",  value: state.products.length + " xil", bg: "from-sky-500 to-blue-600", icon: "box" },
    { label: "Bugun sotildi",  value: todaySales.length + " marta",   bg: "from-violet-500 to-purple-600", icon: "check" },
  ];

  return (
    <div className="space-y-5">
      <div className="rounded-3xl bg-gradient-to-br from-amber-500 to-orange-600 p-6 text-white shadow-xl">
        <p className="text-xs font-bold opacity-70 tracking-widest uppercase">Savdo Daftari 📒</p>
        <h2 className="mt-1 text-2xl font-black">Xush kelibsiz!</h2>
        <p className="mt-1 text-sm opacity-75">{new Date().toLocaleDateString("uz-UZ", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</p>
        <div className="mt-4 flex gap-4">
          <div className="bg-white/20 rounded-2xl px-4 py-2 flex-1 text-center">
            <p className="text-xs opacity-75">Foyda</p>
            <p className="font-black text-lg">{fmt(todayProfit)}</p>
          </div>
          <div className="bg-white/20 rounded-2xl px-4 py-2 flex-1 text-center">
            <p className="text-xs opacity-75">Aylanma</p>
            <p className="font-black text-lg">{fmt(todayRevenue)}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {cards.map(c => (
          <div key={c.label} className="rounded-2xl bg-white p-4 shadow-sm border border-stone-100">
            <div className={`inline-flex rounded-xl p-2.5 bg-gradient-to-br ${c.bg} text-white mb-3 shadow-sm`}>
              <Icon name={c.icon} cls="w-4 h-4" />
            </div>
            <p className="text-xs text-stone-500 font-semibold">{c.label}</p>
            <p className="text-base font-black text-stone-800 mt-0.5 leading-tight">{c.value}</p>
          </div>
        ))}
      </div>

      {lowStock.length > 0 && (
        <div className="rounded-2xl bg-red-50 border border-red-200 p-4">
          <div className="flex items-center gap-2 text-red-600 font-bold mb-3 text-sm">
            <Icon name="warn" cls="w-4 h-4" /> Tugayotgan tovarlar!
          </div>
          {lowStock.map(p => (
            <div key={p.id} className="flex justify-between items-center py-1">
              <span className="text-sm text-stone-700">{p.name}</span>
              <span className="text-sm font-black text-red-500 bg-red-100 px-2 py-0.5 rounded-lg">{p.qty} dona qoldi</span>
            </div>
          ))}
        </div>
      )}

      <div>
        <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-3">Oxirgi sotuvlar</p>
        <div className="space-y-2">
          {state.sales.slice(0, 6).map(s => (
            <div key={s.id} className="flex items-center justify-between bg-white rounded-2xl px-4 py-3 border border-stone-100 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center">
                  <Icon name="cart" cls="w-4 h-4 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-stone-800">{s.productName}</p>
                  <p className="text-xs text-stone-400">{s.qty} dona · {s.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-black text-emerald-600">+{fmt(s.profit)}</p>
                <p className="text-xs text-stone-400">{fmt(s.total)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
