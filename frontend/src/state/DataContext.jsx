import React, { createContext, useCallback, useContext, useState } from "react";

const DataContext = createContext();

export function DataProvider({ children }) {
  const [items, setItems] = useState([]);

  const fetchItems = useCallback(async (signal, q = "") => {
    try {
      const url = `/api/items?limit=500${q ? `&q=${encodeURIComponent(q)}` : ''}`;
      const res = await fetch(url, { signal });
      if (!res.ok) throw new Error("Network response was not ok");
      const json = await res.json();
      setItems(json);
    } catch (err) {
      if (err.name !== "AbortError") console.error("Fetch error:", err);
    }
  }, []);

  return (
    <DataContext.Provider value={{ items, fetchItems }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
