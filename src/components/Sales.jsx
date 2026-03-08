import { useState } from "react";
import { useStore, fmt } from "../store/store";
import { today } from "../store/extendedReducer";
import { Icon } from "./Icon";

export function Sales() {
  const { state, dispatch } = useStore();
  const [selected, setSelected] = useState(null);
  const [qty, setQty] = useState(1);
  const [flash, setFlash] = useState(false);
  const [seller, setSeller] = useState("Admin");
  const [editingSaleId, setEditingSaleId] = useState(null);
  const [editingQty, setEditingQty] = useState(1);

  const product = selected ? state.products.find(p => p.id === selected) : null;

  const sell = () => {
    if (!product || qty < 1 || qty > product.qty) return;
    dispatch({ type: "RECORD_SALE", payload: { productId: selected, qty, seller } });
    setFlash(true);
    setTimeout(() => { setFlash(false); setSelected(null); setQty(1); }, 1800);
  };

  const handleEditSale = (saleId, newQty) => {
    dispatch({ type: "EDIT_SALE", payload: { saleId, qty: newQty } });
    setEditingSaleId(null);
  };

  const handleDeleteSale = (saleId) => {
    if (window.confirm("Sotuvni o'chirmoqchimisiz?")) {
      dispatch({ type: "DELETE_SALE", payload: saleId });
    }
  };

  const handleReturn = (saleId, defaultQty) => {
    const returnQty = prompt(`Qaytarish miqdorini kiriting (max: ${defaultQty}):`, "1");
    if (returnQty && +returnQty > 0 && +returnQty <= defaultQty) {
      dispatch({ type: "ADD_RETURN", payload: { saleId, qty: +returnQty } });
      alert("Qaytarma qeyd qilindi!");
    }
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
            <p className="text-xs font-bold text-stone-500 mb-2">Sotuvchi</p>
            <select value={seller} onChange={e => setSeller(e.target.value)}
              className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2 text-sm font-semibold text-stone-800">
              {state.users.map(u => <option key={u.id} value={u.name}>{u.name}</option>)}
            </select>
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
              <div className="flex-1">
                <p className="text-sm font-black text-stone-800">{s.productName}</p>
                <p className="text-xs text-stone-400 font-semibold">{s.qty} dona · {s.seller}</p>
              </div>
              <div className="text-right mr-3">
                <p className="text-sm font-black text-emerald-600">+{fmt(s.profit)}</p>
                <p className="text-xs text-stone-400">{fmt(s.total)}</p>
              </div>
              <div className="flex gap-1">
                <button onClick={() => handleReturn(s.id, s.qty)}
                  className="p-2 rounded-lg bg-blue-50 text-blue-400 hover:bg-blue-100 text-xs font-black">
                  ↩️
                </button>
                <button onClick={() => { setEditingSaleId(s.id); setEditingQty(s.qty); }}
                  className="p-2 rounded-lg bg-yellow-50 text-yellow-400 hover:bg-yellow-100">
                  <Icon name="pencil" cls="w-3 h-3" />
                </button>
                <button onClick={() => handleDeleteSale(s.id)}
                  className="p-2 rounded-lg bg-red-50 text-red-400 hover:bg-red-100">
                  <Icon name="trash" cls="w-3 h-3" />
                </button>
              </div>

              {editingSaleId === s.id && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setEditingSaleId(null)}>
                  <div className="bg-white rounded-2xl p-4 space-y-3 w-80" onClick={e => e.stopPropagation()}>
                    <h3 className="font-black">Sotuvni tahrirlash</h3>
                    <div className="flex items-center gap-2">
                      <button onClick={() => setEditingQty(Math.max(1, editingQty - 1))} className="px-3 py-2 bg-stone-100 rounded-lg">−</button>
                      <input type="number" value={editingQty} onChange={e => setEditingQty(+e.target.value)} className="flex-1 px-3 py-2 border rounded-lg" />
                      <button onClick={() => setEditingQty(editingQty + 1)} className="px-3 py-2 bg-amber-500 text-white rounded-lg">+</button>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => setEditingSaleId(null)} className="flex-1 px-4 py-2 bg-stone-300 rounded-lg">Bekor</button>
                      <button onClick={() => handleEditSale(s.id, editingQty)} className="flex-1 px-4 py-2 bg-emerald-500 text-white rounded-lg">Saqlash</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
      </div>
    </div>
  );
}
