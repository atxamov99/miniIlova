import { fmt } from "../store/store";
import { Icon } from "./Icon";

export function SimpleChart({ data, title }) {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-6 border border-stone-100 shadow-sm text-center">
        <Icon name="chart" cls="w-12 h-12 mx-auto text-stone-300 mb-2" />
        <p className="text-stone-400 text-sm">Ma'lumot topilmadi</p>
      </div>
    );
  }

  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <div className="bg-white rounded-2xl p-5 border border-stone-100 shadow-sm space-y-4">
      {title && <h3 className="font-black text-stone-800">{title}</h3>}
      
      <div className="space-y-3">
        {data.map((item, i) => (
          <div key={i} className="space-y-1">
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold text-stone-700">{item.label}</span>
              <span className="text-sm font-black text-stone-800">{fmt(item.value)}</span>
            </div>
            <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full transition-all"
                style={{ width: `${(item.value / maxValue) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function StatCard({ label, value, icon, color = "amber", trend = null }) {
  const colorMap = {
    amber: "from-amber-500 to-orange-600",
    emerald: "from-emerald-500 to-emerald-600",
    red: "from-red-500 to-red-600",
    sky: "from-sky-500 to-blue-600",
    violet: "from-violet-500 to-purple-600",
  };
  const bgColor = colorMap[color] || colorMap.amber;

  return (
    <div className={`rounded-2xl bg-gradient-to-br ${bgColor} p-4 text-white shadow-md`}>
      <div className="flex items-start justify-between mb-2">
        <Icon name={icon} cls="w-5 h-5 opacity-75" />
        {trend && (
          <span className={`text-xs font-black px-2 py-1 rounded-lg ${trend > 0 ? 'bg-emerald-500/30' : 'bg-red-500/30'}`}>
            {trend > 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>
      <p className="text-xs font-bold opacity-75">{label}</p>
      <p className="text-2xl font-black mt-1">{value}</p>
    </div>
  );
}

export function DailyTrendChart({ sales, fmt }) {
  // Group sales by date for last 7 days
  const today = new Date();
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    return d.toISOString().split('T')[0];
  }).reverse();

  const data = last7Days.map(date => {
    const daySales = sales.filter(s => s.date === date);
    const profit = daySales.reduce((a, s) => a + s.profit, 0);
    return {
      date: new Date(date).toLocaleDateString('uz-UZ', { month: 'short', day: 'numeric' }),
      profit,
    };
  });

  return (
    <div className="bg-white rounded-2xl p-5 border border-stone-100 shadow-sm space-y-4">
      <h3 className="font-black text-stone-800">Oxirgi 7 kunlik trend</h3>
      
      <div className="flex items-end justify-around h-40 gap-2">
        {data.map((item, i) => {
          const maxProfit = Math.max(...data.map(d => d.profit)) || 1;
          const height = (item.profit / maxProfit) * 100;
          
          return (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <div
                className="w-full bg-gradient-to-t from-amber-400 to-orange-500 rounded-t-lg transition-all hover:opacity-80"
                style={{ height: `${height}%`, minHeight: '5px' }}
                title={fmt(item.profit)}
              />
              <span className="text-xs text-stone-500 text-center whitespace-nowrap">{item.date}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
