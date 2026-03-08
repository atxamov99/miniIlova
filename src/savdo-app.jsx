import { createContext, useContext, useReducer, useState } from "react";

// ─────────────────────────────────────────────
// REDUX-LIKE STORE (useReducer + Context)
// ─────────────────────────────────────────────
function today() {
  return new Date().toISOString().split("T")[0];
}

const initialState = {
  products: [
    { id: 1, name: "Ko'ylak",    buyPrice: 45000,  sellPrice: 70000,  qty: 24 },
    { id: 2, name: "Shim",       buyPrice: 80000,  sellPrice: 120000, qty: 15 },
    { id: 3, name: "Krossovka",  buyPrice: 130000, sellPrice: 200000, qty: 8  },
    { id: 4, name: "Ko'rpacha",  buyPrice: 60000,  sellPrice: 95000,  qty: 3  },
  ],
  sales: [
    { id: 1, productId: 1, productName: "Ko'ylak",   qty: 3, profit: 75000, total: 210000, date: today() },
    { id: 2, productId: 2, productName: "Shim",      qty: 2, profit: 80000, total: 240000, date: today() },
    { id: 3, productId: 3, productName: "Krossovka", qty: 1, profit: 70000, total: 200000, date: today() },
  ],
  nextId: 5,
  nextSaleId: 4,
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_PRODUCT": {
      const p = { ...action.payload, id: state.nextId };
      return { ...state, products: [...state.products, p], nextId: state.nextId + 1 };
    }
    case "UPDATE_PRODUCT": {
      return {
        ...state,
        products: state.products.map(p => p.id === action.payload.id ? { ...p, ...action.payload } : p),
      };
    }
    case "DELETE_PRODUCT": {
      return { ...state, products: state.products.filter(p => p.id !== action.payload) };
    }
    case "RECORD_SALE": {
      const { productId, qty } = action.payload;
      const product = state.products.find(p => p.id === productId);
      if (!product || product.qty < qty) return state;
      const profit = (product.sellPrice - product.buyPrice) * qty;
      const total = product.sellPrice * qty;
      const sale = { id: state.nextSaleId, productId, productName: product.name, qty, profit, total, date: today() };
      return {
        ...state,
        sales: [sale, ...state.sales],
        nextSaleId: state.nextSaleId + 1,
        products: state.products.map(p => p.id === productId ? { ...p, qty: p.qty - qty } : p),
      };
    }
    default: return state;
  }
}

const StoreContext = createContext(null);
const useStore = () => useContext(StoreContext);
const fmt = n => Number(n).toLocaleString("uz-UZ") + " so'm";

// ─────────────────────────────────────────────
// ICONS
// ─────────────────────────────────────────────
const icons = {
  home:   "M2.25 12l8.954-8.955a1.5 1.5 0 012.092 0L22.5 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25",
  box:    "M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z",
  cart:   "M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z",
  chart:  "M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z",
  plus:   "M12 4.5v15m7.5-7.5h-15",
  trash:  "M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0",
  pencil: "M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10",
  check:  "M4.5 12.75l6 6 9-13.5",
  x:      "M6 18L18 6M6 6l12 12",
  warn:   "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z",
};

const Icon = ({ name, cls = "w-5 h-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
    strokeWidth={1.8} stroke="currentColor" className={cls}>
    <path strokeLinecap="round" strokeLinejoin="round" d={icons[name]} />
  </svg>
);

// ─────────────────────────────────────────────
// DASHBOARD
// ─────────────────────────────────────────────
function Dashboard() {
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

// ─────────────────────────────────────────────
// PRODUCTS
// ─────────────────────────────────────────────
function Products() {
  const { state, dispatch } = useStore();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", buyPrice: "", sellPrice: "", qty: "" });

  const openAdd  = () => { setEditing(null); setForm({ name: "", buyPrice: "", sellPrice: "", qty: "" }); setShowForm(true); };
  const openEdit = p  => { setEditing(p.id); setForm({ name: p.name, buyPrice: p.buyPrice, sellPrice: p.sellPrice, qty: p.qty }); setShowForm(true); };

  const save = () => {
    if (!form.name || !form.buyPrice || !form.sellPrice || !form.qty) return;
    const payload = { name: form.name, buyPrice: +form.buyPrice, sellPrice: +form.sellPrice, qty: +form.qty };
    dispatch({ type: editing ? "UPDATE_PRODUCT" : "ADD_PRODUCT", payload: editing ? { id: editing, ...payload } : payload });
    setShowForm(false);
  };

  const profitPct = (b, s) => b && s ? Math.round(((s - b) / b) * 100) : 0;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-black text-stone-800">Tovarlar <span className="text-stone-400 font-semibold text-base">({state.products.length})</span></h2>
        <button onClick={openAdd}
          className="flex items-center gap-1.5 bg-amber-500 text-white text-sm font-black px-4 py-2.5 rounded-xl shadow-md active:scale-95 transition-transform">
          <Icon name="plus" cls="w-4 h-4" /> Qo'shish
        </button>
      </div>

      <div className="space-y-2">
        {state.products.map(p => {
          const pct = profitPct(p.buyPrice, p.sellPrice);
          return (
            <div key={p.id} className="bg-white rounded-2xl p-4 border border-stone-100 shadow-sm">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <p className="font-black text-stone-800 text-base">{p.name}</p>
                  <p className="text-xs text-stone-400 mt-0.5">Xarid: {fmt(p.buyPrice)}</p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    <span className="text-xs bg-amber-100 text-amber-700 px-2.5 py-1 rounded-xl font-bold">{fmt(p.sellPrice)}</span>
                    <span className="text-xs bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-xl font-bold">+{pct}%</span>
                    <span className={`text-xs px-2.5 py-1 rounded-xl font-black ${p.qty <= 5 ? "bg-red-100 text-red-600" : "bg-sky-100 text-sky-700"}`}>
                      {p.qty} dona
                    </span>
                  </div>
                </div>
                <div className="flex gap-1.5 flex-shrink-0">
                  <button onClick={() => openEdit(p)} className="p-2 rounded-xl bg-stone-100 text-stone-500 active:scale-90 transition-transform">
                    <Icon name="pencil" cls="w-4 h-4" />
                  </button>
                  <button onClick={() => dispatch({ type: "DELETE_PRODUCT", payload: p.id })} className="p-2 rounded-xl bg-red-50 text-red-400 active:scale-90 transition-transform">
                    <Icon name="trash" cls="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm" onClick={() => setShowForm(false)}>
          <div className="w-full max-w-sm bg-white rounded-t-3xl p-6 space-y-4 shadow-2xl" style={{ animation: "slideUp .28s ease-out" }} onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-stone-800">{editing ? "Tahrirlash" : "Yangi tovar qo'shish"}</h3>
              <button onClick={() => setShowForm(false)} className="p-2 rounded-xl bg-stone-100 text-stone-500">
                <Icon name="x" cls="w-4 h-4" />
              </button>
            </div>
            {[
              { k: "name",      label: "Tovar nomi",          type: "text",   ph: "Ko'ylak, Shim..." },
              { k: "buyPrice",  label: "Xarid narxi (so'm)",  type: "number", ph: "45000" },
              { k: "sellPrice", label: "Sotuv narxi (so'm)",  type: "number", ph: "70000" },
              { k: "qty",       label: "Miqdor (dona)",       type: "number", ph: "20" },
            ].map(f => (
              <div key={f.k}>
                <label className="text-xs font-bold text-stone-500 mb-1.5 block">{f.label}</label>
                <input type={f.type} placeholder={f.ph} value={form[f.k]}
                  onChange={e => setForm({ ...form, [f.k]: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-sm font-semibold text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-400" />
              </div>
            ))}
            {form.buyPrice && form.sellPrice && +form.sellPrice > +form.buyPrice && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm">
                <span className="text-emerald-700 font-bold">Foyda: {fmt(+form.sellPrice - +form.buyPrice)} ({profitPct(+form.buyPrice, +form.sellPrice)}%)</span>
              </div>
            )}
            <button onClick={save} className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-black py-4 rounded-2xl shadow-lg active:scale-95 transition-transform text-base">
              {editing ? "✓ Saqlash" : "+ Qo'shish"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// SALES
// ─────────────────────────────────────────────
function Sales() {
  const { state, dispatch } = useStore();
  const [selected, setSelected] = useState(null);
  const [qty, setQty] = useState(1);
  const [flash, setFlash] = useState(false);

  const product = selected ? state.products.find(p => p.id === selected) : null;

  const sell = () => {
    if (!product || qty < 1 || qty > product.qty) return;
    dispatch({ type: "RECORD_SALE", payload: { productId: selected, qty } });
    setFlash(true);
    setTimeout(() => { setFlash(false); setSelected(null); setQty(1); }, 1800);
  };

  return (
    <div className="space-y-5">
      <h2 className="text-lg font-black text-stone-800">Sotuv qilish</h2>

      {flash && (
        <div className="rounded-2xl bg-emerald-500 text-white p-4 flex items-center gap-3 shadow-xl" style={{ animation: "slideUp .2s ease-out" }}>
          <div className="w-8 h-8 bg-white/20 rounded-xl flex items-center justify-center">
            <Icon name="check" cls="w-5 h-5" />
          </div>
          <p className="font-black text-base">Sotuv qo'shildi! 🎉</p>
        </div>
      )}

      <div>
        <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-3">Tovarni tanlang</p>
        <div className="grid grid-cols-2 gap-2">
          {state.products.map(p => (
            <button key={p.id} onClick={() => { setSelected(p.id === selected ? null : p.id); setQty(1); }}
              disabled={p.qty === 0}
              className={`text-left p-4 rounded-2xl border-2 transition-all active:scale-95 ${
                selected === p.id
                  ? "border-amber-500 bg-amber-50 shadow-md"
                  : p.qty === 0
                  ? "border-stone-100 bg-stone-50 opacity-40 cursor-not-allowed"
                  : "border-stone-100 bg-white hover:border-amber-300 shadow-sm"
              }`}>
              <p className="font-black text-stone-800 text-sm">{p.name}</p>
              <p className="text-xs text-stone-500 mt-0.5">{fmt(p.sellPrice)}</p>
              <p className={`text-xs font-black mt-2 ${p.qty <= 5 ? "text-red-500" : "text-sky-600"}`}>{p.qty} dona</p>
            </button>
          ))}
        </div>
      </div>

      {product && (
        <div className="bg-white rounded-2xl p-5 border-2 border-amber-300 shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <p className="font-black text-stone-800 text-base">{product.name}</p>
            <span className="bg-amber-500 text-white text-xs font-black px-3 py-1.5 rounded-xl">{fmt(product.sellPrice)}</span>
          </div>

          <div>
            <p className="text-xs font-bold text-stone-500 mb-2">Miqdor</p>
            <div className="flex items-center gap-3">
              <button onClick={() => setQty(q => Math.max(1, q - 1))}
                className="w-12 h-12 rounded-2xl bg-stone-100 hover:bg-stone-200 font-black text-xl text-stone-700 active:scale-90 transition-transform flex items-center justify-center">−</button>
              <div className="flex-1 bg-stone-50 border-2 border-stone-200 rounded-2xl py-3 text-center font-black text-2xl text-stone-800">{qty}</div>
              <button onClick={() => setQty(q => Math.min(product.qty, q + 1))}
                className="w-12 h-12 rounded-2xl bg-amber-500 text-white font-black text-xl active:scale-90 transition-transform flex items-center justify-center">+</button>
            </div>
          </div>

          <div className="bg-stone-50 rounded-xl px-4 py-3 space-y-1.5">
            <div className="flex justify-between text-sm">
              <span className="text-stone-500 font-semibold">Jami summa</span>
              <span className="font-black text-stone-800">{fmt(product.sellPrice * qty)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-stone-500 font-semibold">Sof foyda</span>
              <span className="font-black text-emerald-600">{fmt((product.sellPrice - product.buyPrice) * qty)}</span>
            </div>
          </div>

          <button onClick={sell}
            className="w-full bg-gradient-to-r from-emerald-500 to-green-500 text-white font-black py-4 rounded-2xl shadow-lg active:scale-95 transition-transform text-base flex items-center justify-center gap-2">
            <Icon name="check" cls="w-5 h-5" /> Sotdim!
          </button>
        </div>
      )}

      <div>
        <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-3">Bugungi sotuvlar</p>
        {state.sales.filter(s => s.date === today()).length === 0
          ? <p className="text-center text-stone-400 text-sm py-8">Hali sotuv amalga oshirilmagan</p>
          : state.sales.filter(s => s.date === today()).map(s => (
            <div key={s.id} className="flex items-center justify-between bg-white rounded-2xl px-4 py-3 border border-stone-100 shadow-sm mb-2">
              <div>
                <p className="text-sm font-black text-stone-800">{s.productName}</p>
                <p className="text-xs text-stone-400 font-semibold">{s.qty} dona</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-black text-emerald-600">+{fmt(s.profit)}</p>
                <p className="text-xs text-stone-400">{fmt(s.total)}</p>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// REPORTS
// ─────────────────────────────────────────────
function Reports() {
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

// ─────────────────────────────────────────────
// APP ROOT
// ─────────────────────────────────────────────
const NAV = [
  { key: "home",     label: "Asosiy",  icon: "home"  },
  { key: "products", label: "Tovarlar",icon: "box"   },
  { key: "sales",    label: "Sotuv",   icon: "cart"  },
  { key: "reports",  label: "Hisobot", icon: "chart" },
];

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [page, setPage] = useState("home");

  const PAGES = { home: <Dashboard />, products: <Products />, sales: <Sales />, reports: <Reports /> };

  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@500;600;700;800;900&display=swap');
        * { font-family: 'Nunito', sans-serif; box-sizing: border-box; }
        @keyframes slideUp { from { transform: translateY(40px); opacity: 0 } to { transform: translateY(0); opacity: 1 } }
        ::-webkit-scrollbar { display: none; }
        input[type=number]::-webkit-inner-spin-button, input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; }
      `}</style>

      <div className="bg-stone-50 min-h-screen flex flex-col" style={{ maxWidth: 430, margin: "0 auto", position: "relative" }}>
        {/* Header */}
        <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-100 px-5 py-3.5 flex items-center justify-between shadow-sm">
          <div>
            <p className="text-2xs text-amber-500 font-black tracking-[0.2em] uppercase text-xs">SAVDO</p>
            <p className="font-black text-stone-800 text-base leading-tight">{NAV.find(n => n.key === page)?.label}</p>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-md">
            <span className="text-white font-black text-base">S</span>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 pt-5 pb-28">
          {PAGES[page]}
        </div>

        {/* Bottom nav */}
        <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center">
          <div className="w-full bg-white/95 backdrop-blur-md border-t border-stone-100 px-2 py-2 shadow-2xl" style={{ maxWidth: 430 }}>
            <div className="flex items-center justify-around">
              {NAV.map(n => (
                <button key={n.key} onClick={() => setPage(n.key)}
                  className={`flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-2xl transition-all active:scale-90 ${page === n.key ? "text-amber-600" : "text-stone-400"}`}>
                  <div className={`p-2 rounded-xl transition-all ${page === n.key ? "bg-amber-100" : ""}`}>
                    <Icon name={n.icon} cls="w-5 h-5" />
                  </div>
                  <span className={`text-xs font-black ${page === n.key ? "text-amber-600" : "text-stone-400"}`}>{n.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </StoreContext.Provider>
  );
}
