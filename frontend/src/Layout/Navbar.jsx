import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="logo">
        <img src="/logo.png" alt="Logo" />
      </div>

      <nav className="nav-links">
        <Link to="/" className="active">
          Home
        </Link>
        <Link to="/">Features</Link>
        <Link to="/">About</Link>
      </nav>
 
      <div className="nav-buttons">
        <Link to="/login">
          <button className="login-btn1"> Admin Login</button>
        </Link>
        <Link to="/login">
          <button className="login-btn1">Login</button>
        </Link>

        <Link to="/Register">
          <button className="register-btn1">Register</button>
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
