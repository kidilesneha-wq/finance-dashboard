import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const monthlyData = [
  { month: "Jan", balance: 2000 },
  { month: "Feb", balance: 3500 },
  { month: "Mar", balance: 3000 },
  { month: "Apr", balance: 4500 },
  { month: "May", balance: 4000 },
];

const categoryData = [
  { name: "Food", value: 2000 },
  { name: "Travel", value: 1500 },
  { name: "Shopping", value: 1000 },
];

const COLORS = ["#00C49F", "#FF8042", "#0088FE"];

function Dashboard() {
  const totalIncome = 10000;
  const totalExpense = 4500;
  const balance = totalIncome - totalExpense;

  return (
    <div style={{ padding: "20px" }}>
      <h2>📊 Dashboard Overview</h2>

      {/* Summary Cards */}
      <div style={cardContainer}>
        <div style={{ ...card, background: "#6c63ff" }}>
          <h3>Total Balance</h3>
          <p>₹ {balance}</p>
        </div>

        <div style={{ ...card, background: "#00c853" }}>
          <h3>Income</h3>
          <p>₹ {totalIncome}</p>
        </div>

        <div style={{ ...card, background: "#ff5252" }}>
          <h3>Expenses</h3>
          <p>₹ {totalExpense}</p>
        </div>
      </div>

      {/* Charts Section */}
      <div style={{ display: "flex", gap: "20px" }}>
        
        {/* Line Chart (Time-based) */}
        <div style={chartBox}>
          <h3>Balance Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={monthlyData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="balance" stroke="#6c63ff" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart (Category-based) */}
        <div style={chartBox}>
          <h3>Spending Breakdown</h3>
          <PieChart width={300} height={250}>
            <Pie
              data={categoryData}
              dataKey="value"
              nameKey="name"
              outerRadius={80}
            >
              {categoryData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </div>

      </div>
    </div>
  );
}

const cardContainer = {
  display: "flex",
  gap: "20px",
  marginBottom: "20px",
};

const card = {
  flex: 1,
  padding: "20px",
  borderRadius: "10px",
  color: "white",
  textAlign: "center",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
};

const chartBox = {
  flex: 1,
  background: "#fff",
  padding: "15px",
  borderRadius: "10px",
  boxShadow: "0 0 10px rgba(0,0,0,0.1)",
};

export default Dashboard;