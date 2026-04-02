import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <div className="navbar">
      <h1 className="logo">💰 Finance</h1>

     <center> <h1><div className="menu">
        <Link to="/">Dashboard</Link>
        <Link to="/transactions">Transactions</Link>
        <Link to="/insights">Insights</Link>
      </div></h1></center>
    </div>
  );
}

export default Navbar;