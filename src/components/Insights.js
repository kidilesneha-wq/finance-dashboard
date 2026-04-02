import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "./Insights.css";

function Insights() {
  const data = [
    { month: "Jan", expense: 2000 },
    { month: "Feb", expense: 3000 },
    { month: "Mar", expense: 1500 },
    { month: "Apr", expense: 4000 },
  ];

  const categoryData = [
    { category: "Food", amount: 2000 },
    { category: "Travel", amount: 1500 },
    { category: "Shopping", amount: 2500 },
  ];

  const highestCategory = categoryData.reduce((max, curr) =>
    curr.amount > max.amount ? curr : max
  );

  const totalExpense = categoryData.reduce((a, b) => a + b.amount, 0);

  const observation =
    highestCategory.amount > totalExpense / 2
      ? "⚠️ High spending on one category!"
      : "✅ Spending is balanced.";

  return (
    <div className="container">
      <h1 className="title">📈 Insights Dashboard</h1>

      {/* Cards */}
      <div className="cards">
        <div className="card gradient1">
          <h3>💸 Highest Spending</h3>
          <h2>{highestCategory.category}</h2>
          <p>₹ {highestCategory.amount}</p>
        </div>

        <div className="card gradient2">
          <h3>📊 Total Expense</h3>
          <h2>₹ {totalExpense}</h2>
        </div>

        <div className="card gradient3">
          <h3>💡 Observation</h3>
          <p>{observation}</p>
        </div>
      </div>

      {/* Chart */}
      <div className="chart-card">
        <h3>📅 Monthly Expense Comparison</h3>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="expense" radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Insights;