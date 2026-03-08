export function today() {
  return new Date().toISOString().split("T")[0];
}

export const initialState = {
  products: [
    { id: 1, name: "Ko'ylak",    buyPrice: 45000,  sellPrice: 70000,  qty: 24, category: "Kiyim", image: null, sku: "KOY001" },
    { id: 2, name: "Shim",       buyPrice: 80000,  sellPrice: 120000, qty: 15, category: "Kiyim", image: null, sku: "SHI002" },
    { id: 3, name: "Krossovka",  buyPrice: 130000, sellPrice: 200000, qty: 8,  category: "Oyoq kiyimi", image: null, sku: "KRO003" },
    { id: 4, name: "Ko'rpacha",  buyPrice: 60000,  sellPrice: 95000,  qty: 3,  category: "Boshqa", image: null, sku: "KOR004" },
  ],
  sales: [
    { id: 1, productId: 1, productName: "Ko'ylak",   qty: 3, profit: 75000, total: 210000, date: today(), seller: "Admin" },
    { id: 2, productId: 2, productName: "Shim",      qty: 2, profit: 80000, total: 240000, date: today(), seller: "Admin" },
    { id: 3, productId: 3, productName: "Krossovka", qty: 1, profit: 70000, total: 200000, date: today(), seller: "Admin" },
  ],
  expenses: [
    { id: 1, name: "Rent", amount: 500000, date: today(), category: "Ijarа" },
  ],
  categories: ["Kiyim", "Oyoq kiyimi", "Boshqa"],
  users: [
    { id: 1, name: "Admin", role: "admin", phone: "+998901234567" },
  ],
  returns: [],
  nextId: 5,
  nextSaleId: 4,
  nextExpenseId: 2,
  theme: "light",
};

export function extendedReducer(state, action) {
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
      const { productId, qty, seller } = action.payload;
      const product = state.products.find(p => p.id === productId);
      if (!product || product.qty < qty) return state;
      const profit = (product.sellPrice - product.buyPrice) * qty;
      const total = product.sellPrice * qty;
      const sale = { id: state.nextSaleId, productId, productName: product.name, qty, profit, total, date: today(), seller: seller || "Admin" };
      return {
        ...state,
        sales: [sale, ...state.sales],
        nextSaleId: state.nextSaleId + 1,
        products: state.products.map(p => p.id === productId ? { ...p, qty: p.qty - qty } : p),
      };
    }
    case "EDIT_SALE": {
      const { saleId, qty } = action.payload;
      const sale = state.sales.find(s => s.id === saleId);
      if (!sale) return state;
      
      const product = state.products.find(p => p.id === sale.productId);
      if (!product) return state;
      
      const qtyDifference = qty - sale.qty;
      const profit = (product.sellPrice - product.buyPrice) * qty;
      const total = product.sellPrice * qty;
      
      return {
        ...state,
        sales: state.sales.map(s => s.id === saleId ? { ...s, qty, profit, total } : s),
        products: state.products.map(p => p.id === sale.productId ? { ...p, qty: p.qty - qtyDifference } : p),
      };
    }
    case "DELETE_SALE": {
      const sale = state.sales.find(s => s.id === action.payload);
      if (!sale) return state;
      
      return {
        ...state,
        sales: state.sales.filter(s => s.id !== action.payload),
        products: state.products.map(p => p.id === sale.productId ? { ...p, qty: p.qty + sale.qty } : p),
      };
    }
    case "ADD_EXPENSE": {
      const exp = { ...action.payload, id: state.nextExpenseId };
      return { ...state, expenses: [...state.expenses, exp], nextExpenseId: state.nextExpenseId + 1 };
    }
    case "DELETE_EXPENSE": {
      return { ...state, expenses: state.expenses.filter(e => e.id !== action.payload) };
    }
    case "ADD_RETURN": {
      const { saleId, qty } = action.payload;
      const sale = state.sales.find(s => s.id === saleId);
      if (!sale) return state;
      
      const product = state.products.find(p => p.id === sale.productId);
      if (!product) return state;
      
      const returnProfit = (product.sellPrice - product.buyPrice) * qty;
      const returnTotal = product.sellPrice * qty;
      
      return {
        ...state,
        returns: [...state.returns, { saleId, qty, profit: returnProfit, total: returnTotal, date: today() }],
        products: state.products.map(p => p.id === sale.productId ? { ...p, qty: p.qty + qty } : p),
      };
    }
    case "ADD_CATEGORY": {
      return { ...state, categories: [...state.categories, action.payload] };
    }
    case "ADD_USER": {
      const user = { ...action.payload, id: state.users.length + 1 };
      return { ...state, users: [...state.users, user] };
    }
    case "TOGGLE_THEME": {
      return { ...state, theme: state.theme === "light" ? "dark" : "light" };
    }
    default: return state;
  }
}
