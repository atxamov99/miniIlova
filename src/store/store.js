import { createContext, useContext } from "react";

export const StoreContext = createContext(null);

export const useStore = () => useContext(StoreContext);

export const fmt = n => Number(n).toLocaleString("uz-UZ") + " so'm";
