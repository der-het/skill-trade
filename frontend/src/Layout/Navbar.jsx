import React, { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const location = useLocation();

  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const indicatorRef = useRef(null);

  const [activeRef, setActiveRef] = useState(homeRef);

  useEffect(() => {
    if (location.pathname === "/") {
      setActiveRef(homeRef);
    } else if (location.pathname === "/about") {
      setActiveRef(aboutRef);
    }
  }, [location]);

  useEffect(() => {
    if (activeRef.current && indicatorRef.current) {
      indicatorRef.current.style.width = `${activeRef.current.offsetWidth}px`;

      indicatorRef.current.style.left = `${activeRef.current.offsetLeft}px`;
    }
  }, [activeRef]);

  return (
    <header className="navbar">
      <div className="logo">
        <img src="/logo.png" alt="Logo" />
      </div>

      <nav className="nav-links">
        <NavLink ref={homeRef} to="/" end>
          Home
        </NavLink>

        <NavLink ref={aboutRef} to="/about">
          About
        </NavLink>

        <span className="nav-indicator" ref={indicatorRef}></span>
      </nav>

      <div className="nav-buttons">
        <NavLink to="/login">
          <button className="login-btn1">Login</button>
        </NavLink>

        <NavLink to="/register">
          <button className="register-btn1">Register</button>
        </NavLink>
      </div>
    </header>
  );
};

export default Navbar;
