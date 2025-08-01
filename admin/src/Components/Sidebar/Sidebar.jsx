import React from "react";
import "./Sidebar.css";
import { Link } from "react-router-dom";
import add_product_icon from "../../assets/Product_Cart.svg";
import list_product_icon from "../../assets/Product_list_icon.svg";
import admin_logs_icon from "../../assets/admin.jpeg"; // ✅ Import admin logo

const Sidebar = () => {
  return (
    <div className="sidebar">
      <Link to={"/addproduct"} style={{ textDecoration: "none" }}>
        <div className="sidebar-item">
          <img src={add_product_icon} alt="Add Product" />
          <p>Add Product</p>
        </div>
      </Link>

      <Link to={"/listproduct"} style={{ textDecoration: "none" }}>
        <div className="sidebar-item">
          <img src={list_product_icon} alt="Product List" />
          <p>Product List</p>
        </div>
      </Link>

      {/* ✅ New Admin Logs button */}
      <Link to={"/logs"} style={{ textDecoration: "none" }}>
        <div className="sidebar-item">
          <img src={admin_logs_icon} alt="Admin Logs" />
          <p>Admin Logs</p>
        </div>
      </Link>
    </div>
  );
};

export default Sidebar;
