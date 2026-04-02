import React, { createContext, useState, useEffect } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // 🔐 Role
  const [role, setRole] = useState(
    localStorage.getItem("role") || "viewer"
  );

  // 💸 Transactions
  const [transactions, setTransactions] = useState(
    JSON.parse(localStorage.getItem("transactions")) || []
  );

  // 🔍 Filters
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("");

  // 💾 Auto Save
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
    localStorage.setItem("role", role);
  }, [transactions, role]);

  // ➕ Add
  const addTransaction = (data) => {
    const newData = {
      ...data,
      id: Date.now(),
    };
    setTransactions([newData, ...transactions]);
  };

  // ❌ Delete
  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  // 📊 Filter Logic
  const filteredData = transactions
    .filter((t) =>
      t.category?.toLowerCase().includes(search.toLowerCase())
    )
    .filter((t) => (filter === "all" ? true : t.type === filter));

  if (sort === "low") {
    filteredData.sort((a, b) => a.amount - b.amount);
  } else if (sort === "high") {
    filteredData.sort((a, b) => b.amount - a.amount);
  }

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        transactions,
        addTransaction,
        deleteTransaction,
        filteredData,
        search,
        setSearch,
        filter,
        setFilter,
        sort,
        setSort,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};