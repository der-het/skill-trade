import React from "react";
import "./ASidebar.css";
import { NavLink } from "react-router-dom";

import {
  FaTachometerAlt,
  FaUsers,
  FaBrain,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

function ASidebar() {
  const activeClass = ({ isActive }) =>
    isActive ? "sidebar__link sidebar__link--active" : "sidebar__link";

  return (
    <aside className="sidebar">

      {/* Logo */}
      <div className="sidebar__brand">
        <h2>SkillThread</h2>
        <p>Admin Panel</p>
      </div>

      {/* Menu */}
      <nav className="sidebar__nav">

        <NavLink
          to="/admin/dashboard"
          className={activeClass}
        >
          <FaTachometerAlt />
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/admin/users"
          className={activeClass}
        >
          <FaUsers />
          <span>Users</span>
        </NavLink>

        <NavLink
          to="/admin/skills"
          className={activeClass}
        >
          <FaBrain />
          <span>Skills</span>
        </NavLink>

        <NavLink
          to="/admin/analytics"
          className={activeClass}
        >
          <FaChartBar />
          <span>Analytics</span>
        </NavLink>

        <NavLink
          to="/admin/settings"
          className={activeClass}
        >
          <FaCog />
          <span>Settings</span>
        </NavLink>

      </nav>

      {/* Footer */}
      <div className="sidebar__footer">

        <div className="sidebar__profile">
          <h4>Admin</h4>
          <p>Master Admin</p>
        </div>

        
        <NavLink
          to="/admin/dashboard"
          className={activeClass}
        >
          <FaSignOutAlt />
          <span>Dashboard</span>
        </NavLink>

      </div>

    </aside>
  );
}

export default ASidebar;