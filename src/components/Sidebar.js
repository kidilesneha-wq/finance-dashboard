import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div>
      <h3>Menu</h3>
      <ul>
        <li><Link to="/Dashboard">Dashboard</Link></li>
        <li><Link to="/Transactions">Transactions</Link></li>
        <li><Link to="/Insights">Insights</Link></li>
      </ul>
    </div>
  );
}

export default Sidebar;