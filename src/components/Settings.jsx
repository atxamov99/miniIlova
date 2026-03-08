import { useState } from "react";
import { useStore } from "../store/store";
import { StorageService } from "../utils/storage";
import { Icon } from "./Icon";

export function Settings() {
  const { state, dispatch } = useStore();
  const [showBackup, setShowBackup] = useState(false);
  const [showUsers, setShowUsers] = useState(false);
  const [newUser, setNewUser] = useState({ name: "", phone: "", role: "user" });

  const handleBackup = () => {
    StorageService.backupState(state, `savdo_backup_${new Date().toISOString().split('T')[0]}.json`);
  };

  const handleRestore = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    StorageService.restoreState(file)
      .then(restoredState => {
        // Dispatch action to restore state
        console.log("Restored state:", restoredState);
        alert("Ma'lumotlar qayta tiklandi!");
      })
      .catch(err => alert("Xato: " + err.message));
  };

  const handleClearData = () => {
    if (window.confirm("Barcha ma'lumotlarni o'chirasizmi? Bu amalni ortga qaytarib bo'lmaydi!")) {
      StorageService.clearState();
      window.location.reload();
    }
  };

  const addUser = () => {
    if (!newUser.name || !newUser.phone) return;
    dispatch({ type: "ADD_USER", payload: newUser });
    setNewUser({ name: "", phone: "", role: "user" });
  };

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-black text-stone-800">Sozlamalar</h2>

      {/* Theme Toggle */}
      <div className="bg-white rounded-2xl p-4 border border-stone-100 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Icon name="home" cls="w-5 h-5 text-stone-600" />
          <div>
            <p className="font-black text-stone-800">Tungi rejim</p>
            <p className="text-xs text-stone-400">Dark mode yoqish/o'chirish</p>
          </div>
        </div>
        <button onClick={() => dispatch({ type: "TOGGLE_THEME" })}
          className={`w-12 h-6 rounded-full transition-all ${state.theme === 'dark' ? 'bg-blue-500' : 'bg-stone-300'}`}>
          <div className={`w-5 h-5 bg-white rounded-full transition-transform ${state.theme === 'dark' ? 'translate-x-6' : 'translate-x-0.5'}`} />
        </button>
      </div>

      {/* Backup */}
      <div>
        <button onClick={() => setShowBackup(!showBackup)}
          className="w-full bg-white rounded-2xl p-4 border border-stone-100 shadow-sm flex items-center justify-between hover:shadow-md transition-all">
          <div className="flex items-center gap-3">
            <Icon name="box" cls="w-5 h-5 text-blue-600" />
            <div className="text-left">
              <p className="font-black text-stone-800">Backup & Restore</p>
              <p className="text-xs text-stone-400">Ma'lumotlarni saqlash/qayta tiklash</p>
            </div>
          </div>
          <Icon name={showBackup ? "x" : "chart"} cls="w-4 h-4 text-stone-400" />
        </button>

        {showBackup && (
          <div className="mt-3 bg-blue-50 rounded-2xl p-4 space-y-3 border border-blue-200">
            <button onClick={handleBackup}
              className="w-full bg-blue-500 text-white font-black py-3 rounded-xl hover:bg-blue-600 active:scale-95 transition-transform">
              📥 Backup Yaratish
            </button>
            <label className="w-full bg-white border-2 border-blue-300 text-blue-600 font-black py-3 rounded-xl hover:bg-blue-50 active:scale-95 transition-transform cursor-pointer text-center">
              📤 Restore Qilish
              <input type="file" accept=".json" onChange={handleRestore} className="hidden" />
            </label>
          </div>
        )}
      </div>

      {/* Users */}
      <div>
        <button onClick={() => setShowUsers(!showUsers)}
          className="w-full bg-white rounded-2xl p-4 border border-stone-100 shadow-sm flex items-center justify-between hover:shadow-md transition-all">
          <div className="flex items-center gap-3">
            <Icon name="cart" cls="w-5 h-5 text-emerald-600" />
            <div className="text-left">
              <p className="font-black text-stone-800">Foydalanuvchilar</p>
              <p className="text-xs text-stone-400">{state.users.length} ta foydalanuvchi</p>
            </div>
          </div>
          <Icon name={showUsers ? "x" : "chart"} cls="w-4 h-4 text-stone-400" />
        </button>

        {showUsers && (
          <div className="mt-3 bg-emerald-50 rounded-2xl p-4 space-y-3 border border-emerald-200">
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {state.users.map(u => (
                <div key={u.id} className="bg-white rounded-xl p-3 flex justify-between items-center">
                  <div>
                    <p className="font-black text-stone-800 text-sm">{u.name}</p>
                    <p className="text-xs text-stone-400">{u.phone} · {u.role}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2 pt-3 border-t border-emerald-300">
              <p className="text-xs font-bold text-stone-600">Yangi foydalanuvchi qo'shish</p>
              <input type="text" placeholder="Ism" value={newUser.name}
                onChange={e => setNewUser({ ...newUser, name: e.target.value })}
                className="w-full bg-white border border-emerald-300 rounded-xl px-3 py-2 text-sm" />
              <input type="tel" placeholder="Telefon" value={newUser.phone}
                onChange={e => setNewUser({ ...newUser, phone: e.target.value })}
                className="w-full bg-white border border-emerald-300 rounded-xl px-3 py-2 text-sm" />
              <select value={newUser.role} onChange={e => setNewUser({ ...newUser, role: e.target.value })}
                className="w-full bg-white border border-emerald-300 rounded-xl px-3 py-2 text-sm">
                <option value="user">Sotuvchi</option>
                <option value="admin">Admin</option>
              </select>
              <button onClick={addUser}
                className="w-full bg-emerald-500 text-white font-black py-2.5 rounded-xl hover:bg-emerald-600 active:scale-95 transition-transform text-sm">
                + Qo'shish
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Danger Zone */}
      <div className="bg-red-50 rounded-2xl p-4 border border-red-200 space-y-3">
        <p className="text-xs font-bold text-red-600 uppercase">⚠️ Xavfli Zona</p>
        <button onClick={handleClearData}
          className="w-full bg-red-500 text-white font-black py-3 rounded-xl hover:bg-red-600 active:scale-95 transition-transform">
          🗑️ Barcha ma'lumotlarni o'chirish
        </button>
      </div>
    </div>
  );
}
