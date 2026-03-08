export function today() {
  return new Date().toISOString().split("T")[0];
}

export const initialState = {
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

export function reducer(state, action) {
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
