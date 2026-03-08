import { useState } from "react";
import { Icon } from "./Icon";

export function SearchFilter({ onFilter, placeholder = "Qidirish..." }) {
  const [search, setSearch] = useState("");

  const handleSearch = (value) => {
    setSearch(value);
    if (onFilter) {
      onFilter(value);
    }
  };

  return (
    <div className="relative">
      <input
        type="text"
        placeholder={placeholder}
        value={search}
        onChange={e => handleSearch(e.target.value)}
        className="w-full bg-white border-2 border-stone-200 rounded-2xl px-4 py-3 pl-10 text-sm font-semibold text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
      />
      <Icon name="box" cls="w-4 h-4 text-stone-400 absolute left-3 top-3.5" />
      {search && (
        <button
          onClick={() => handleSearch("")}
          className="absolute right-3 top-3.5 text-stone-400 hover:text-stone-600"
        >
          <Icon name="x" cls="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

export function PriceFilter({ onFilter, minPrice = 0, maxPrice = 500000 }) {
  const [min, setMin] = useState(minPrice);
  const [max, setMax] = useState(maxPrice);

  const handleChange = () => {
    onFilter({ min, max });
  };

  return (
    <div className="bg-white rounded-2xl p-4 border border-stone-100 shadow-sm space-y-3">
      <p className="text-xs font-bold text-stone-500">Narx bo'ylab filtrlash</p>
      
      <div>
        <label className="text-xs text-stone-400">Min: {min.toLocaleString('uz-UZ')} so'm</label>
        <input
          type="range"
          min={minPrice}
          max={maxPrice}
          value={min}
          onChange={(e) => {
            setMin(+e.target.value);
            handleChange();
          }}
          className="w-full"
        />
      </div>

      <div>
        <label className="text-xs text-stone-400">Max: {max.toLocaleString('uz-UZ')} so'm</label>
        <input
          type="range"
          min={minPrice}
          max={maxPrice}
          value={max}
          onChange={(e) => {
            setMax(+e.target.value);
            handleChange();
          }}
          className="w-full"
        />
      </div>
    </div>
  );
}
