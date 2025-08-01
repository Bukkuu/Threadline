import React from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";

const Navbar = () => {
  return (
    <div className="navbar">
      <img src={logo} alt="" className="nav-logo" />
      <h1>Admin Control Panel</h1>
    </div>
  );
};

export default Navbar;
