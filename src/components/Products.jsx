import { useState } from "react";
import { useStore, fmt } from "../store/store";
import { Icon } from "./Icon";
import { SearchFilter } from "./SearchFilter";

export function Products() {
  const { state, dispatch } = useStore();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ name: "", buyPrice: "", sellPrice: "", qty: "", category: "", sku: "", image: null });

  const openAdd  = () => { setEditing(null); setForm({ name: "", buyPrice: "", sellPrice: "", qty: "", category: "", sku: "", image: null }); setShowForm(true); };
  const openEdit = p  => { setEditing(p.id); setForm({ name: p.name, buyPrice: p.buyPrice, sellPrice: p.sellPrice, qty: p.qty, category: p.category || "", sku: p.sku || "", image: p.image }); setShowForm(true); };

  const filteredProducts = state.products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    (p.category && p.category.toLowerCase().includes(search.toLowerCase()))
  );

  const save = () => {
    if (!form.name || !form.buyPrice || !form.sellPrice || !form.qty) return;
    const payload = { name: form.name, buyPrice: +form.buyPrice, sellPrice: +form.sellPrice, qty: +form.qty, category: form.category, sku: form.sku, image: form.image };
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

      <SearchFilter placeholder="Tovar yoki kategoriya..." onFilter={setSearch} />

      <div className="space-y-2">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="box" cls="w-12 h-12 mx-auto text-stone-300 mb-2" />
            <p className="text-stone-400">Topilmadi</p>
          </div>
        ) : (
          filteredProducts.map(p => {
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
        })
        )}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-90 flex items-end justify-center bg-black/50 backdrop-blur-sm" onClick={() => setShowForm(false)}>
          <div className="w-full max-w-sm bg-white rounded-t-3xl shadow-2xl flex flex-col" style={{ animation: "slideUp .28s ease-out", maxHeight: "min(90vh, 90dvh)" }} onClick={e => e.stopPropagation()}>
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-stone-100 flex-shrink-0">
              <h3 className="text-lg font-black text-stone-800">{editing ? "Tahrirlash" : "Yangi tovar qo'shish"}</h3>
              <button onClick={() => setShowForm(false)} className="p-2 rounded-xl bg-stone-100 text-stone-500">
                <Icon name="x" cls="w-4 h-4" />
              </button>
            </div>



            {/* Scrollable Content */}
            <div className="overflow-y-auto p-6 space-y-4 flex-1">
              {[
                { k: "name",      label: "Tovar nomi",          type: "text",   ph: "Ko'ylak, Shim..." },
                { k: "category",  label: "Kategoriya",         type: "text",   ph: "Kiyim, Oyoq kiyimi..." },
                { k: "sku",       label: "SKU/Barcode",        type: "text",   ph: "KOY001" },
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
            </div>

          {/* Button at Top */}
            <div className="px-6 py-4 bg-white flex-shrink-0 border-b border-stone-100">
              <button onClick={save} className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-black py-4 rounded-2xl shadow-lg active:scale-95 transition-transform text-base">
                {editing ? "✓ Saqlash" : "+ Qo'shish"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
