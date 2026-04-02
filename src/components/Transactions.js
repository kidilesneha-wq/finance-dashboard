import React, { useState } from "react";
import "./Transactions.css";

function Transactions() {
  const [role, setRole] = useState("viewer");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const ADMIN_PASSWORD = "admin123";

  const [transactions, setTransactions] = useState([
    { id: 1, date: "2026-04-01", amount: 5000, category: "Salary", type: "income" },
    { id: 2, date: "2026-04-02", amount: 2000, category: "Food", type: "expense" },
  ]);

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [type, setType] = useState("income");

  // 🔐 Login
  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setRole("admin");
      alert("Welcome Admin ✅");
    } else {
      alert("Wrong Password ❌");
    }
    setPassword("");
  };

  // ➕ Add
  const addTransaction = () => {
    if (role !== "admin") return;
    if (!amount || !category || !date) return;

    const newData = {
      id: Date.now(),
      amount: Number(amount),
      category,
      date,
      type,
    };

    setTransactions([...transactions, newData]);
    setAmount("");
    setCategory("");
    setDate("");
  };

  // ❌ Delete
  const deleteTransaction = (id) => {
    if (role !== "admin") return;
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  return (
    <div className="container">
      <h1 className="title">💰 Transactions</h1>

      {/* 🔐 Login Card */}
      <div className="login-card">
        <h3>Admin Login</h3>

        <div className="password-box">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button onClick={() => setShowPassword(!showPassword)}>
            👁
          </button>
        </div>

        <button className="login-btn" onClick={handleLogin}>
          Login
        </button>

        <p className={`role ${role}`}>Role: {role}</p>
      </div>

      {/* ➕ Form */}
      {role === "admin" && (
        <div className="form-card">
          <h3>Add Transaction</h3>

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <select onChange={(e) => setType(e.target.value)}>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <button onClick={addTransaction}>➕ Add</button>
        </div>
      )}

      {/* 📋 List */}
      <div className="list">
        {transactions.map((t) => (
          <div key={t.id} className={`item ${t.type}`}>
            <div>
              <h4>{t.category}</h4>
              <p>{t.date}</p>
            </div>

            <div>
              <p className="amount">₹ {t.amount}</p>
              <span className="type">{t.type}</span>
            </div>

            {role === "admin" && (
              <button onClick={() => deleteTransaction(t.id)}>❌</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Transactions;