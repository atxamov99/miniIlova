import { useState } from "react";
import { useStore, fmt } from "../store/store";
import { today } from "../store/extendedReducer";
import { Icon } from "./Icon";

export function Expenses() {
  const { state, dispatch } = useStore();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", amount: "", category: "Ijarа" });

  const categories = ["Ijarа", "Elektr", "Suv", "Gajibu", "Reklama", "Boshqa"];
  const todoToday = state.expenses.filter(e => e.date === today());
  const totalExpenses = todoToday.reduce((a, e) => a + e.amount, 0);

  const save = () => {
    if (!form.name || !form.amount) return;
    dispatch({
      type: "ADD_EXPENSE",
      payload: { name: form.name, amount: +form.amount, category: form.category, date: today() },
    });
    setForm({ name: "", amount: "", category: "Ijarа" });
    setShowForm(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-black text-stone-800">Xarajatlar</h2>
        <button onClick={() => setShowForm(true)}
          className="flex items-center gap-1.5 bg-red-500 text-white text-sm font-black px-4 py-2.5 rounded-xl shadow-md active:scale-95 transition-transform">
          <Icon name="plus" cls="w-4 h-4" /> Qo'shish
        </button>
      </div>

      <div className="rounded-2xl bg-gradient-to-r from-red-500 to-rose-600 p-4 text-white shadow-lg">
        <p className="text-xs font-bold opacity-75">Bugungi xarajatlar</p>
        <p className="text-2xl font-black mt-1">{fmt(totalExpenses)}</p>
      </div>

      <div className="space-y-2">
        {todoToday.map(e => (
          <div key={e.id} className="bg-white rounded-2xl p-4 border border-stone-100 shadow-sm flex items-center justify-between">
            <div className="flex-1">
              <p className="font-black text-stone-800">{e.name}</p>
              <p className="text-xs text-stone-400">{e.category}</p>
            </div>
            <div className="text-right">
              <p className="font-black text-red-500 text-lg">{fmt(e.amount)}</p>
              <button onClick={() => dispatch({ type: "DELETE_EXPENSE", payload: e.id })}
                className="text-xs text-red-400 hover:text-red-600 font-semibold mt-1">
                O'chirish
              </button>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-90 flex items-end justify-center bg-black/50 backdrop-blur-sm" onClick={() => setShowForm(false)}>
          <div className="w-full max-w-sm bg-white rounded-t-3xl shadow-2xl flex flex-col" style={{ animation: "slideUp .28s ease-out", maxHeight: "min(90vh, 90dvh)" }} onClick={e => e.stopPropagation()}>
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-stone-100 flex-shrink-0">
              <h3 className="text-lg font-black text-stone-800">Xarajat qo'shish</h3>
              <button onClick={() => setShowForm(false)} className="p-2 rounded-xl bg-stone-100 text-stone-500">
                <Icon name="x" cls="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="overflow-y-auto p-6 space-y-4 flex-1">
              <div>
                <label className="text-xs font-bold text-stone-500 mb-1.5 block">Nomi</label>
                <input type="text" placeholder="Ijarа, Elektr..." value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-sm font-semibold text-stone-800 focus:outline-none focus:ring-2 focus:ring-red-400" />
              </div>

              <div>
                <label className="text-xs font-bold text-stone-500 mb-1.5 block">Kategoriya</label>
                <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-sm font-semibold text-stone-800 focus:outline-none focus:ring-2 focus:ring-red-400">
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-stone-500 mb-1.5 block">Summa</label>
                <input type="number" placeholder="50000" value={form.amount}
                  onChange={e => setForm({ ...form, amount: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-sm font-semibold text-stone-800 focus:outline-none focus:ring-2 focus:ring-red-400" />
              </div>
            </div>

            {/* Fixed Button */}
            <div className="p-6 border-t border-stone-100 bg-white flex-shrink-0">
              <button onClick={save} className="w-full bg-gradient-to-r from-red-500 to-rose-600 text-white font-black py-4 rounded-2xl shadow-lg active:scale-95 transition-transform text-base">
                + Qo'shish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
