import React from "react";
import "./Sidebar.css";
import { NavLink } from "react-router-dom";

import {
  FaThLarge,
  FaSearch,
  FaExchangeAlt,
  FaRegHeart,
  FaRegBell,
  FaCalendarAlt,
  FaRegCommentDots,
  FaCog,
  FaSignOutAlt,
  FaQuestionCircle,
  FaPlus,
  FaTimes,
} from "react-icons/fa";

const Sidebar = ({ open, closeSidebar, openShareSkillModal }) => {
  return (
    <aside className={`sidebar ${open ? "show" : ""}`}>
      {/* Mobile Close Button */}
      <button className="close-sidebar" onClick={closeSidebar}>
        <FaTimes />
      </button>

      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo">
          <img src="/logo.png" alt="Logo" />
        </div>

        <div className="logo-text">
          <p>Learning Platform</p>
        </div>
      </div>

      {/* Menu */}
      <ul className="sidebar-menu">
        <li>
          <NavLink
            to="/desh"
            end
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
            onClick={closeSidebar}
          >
            <FaThLarge />
            <span>Dashboard</span>
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/browser"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
            onClick={closeSidebar}
          >
            <FaSearch />
            <span>Browse Skills</span>
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/requests"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
            onClick={closeSidebar}
          >
            <FaExchangeAlt />
            <span>Requests</span>
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
            onClick={closeSidebar}
          >
            <FaRegHeart />
            <span>Favorites</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/messages"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
            onClick={closeSidebar}
          >
            <FaRegCommentDots />
            <span>Messages</span>
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/sessions"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
            onClick={closeSidebar}
          >
            <FaCalendarAlt />
            <span>Sessions</span>
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
            onClick={closeSidebar}
          >
            <FaCog />
            <span>Settings</span>
          </NavLink>
        </li>
      </ul>

      {/* Bottom */}
      <div className="sidebar-bottom">
        <button
          className="share-btn"
          onClick={() => {
            if (openShareSkillModal) {
              openShareSkillModal();
            }

            closeSidebar();
          }}
        >
          <FaPlus />
          <span>Share a New Skill</span>
        </button>

        <button className="logout-btn">
          <FaSignOutAlt />
          <NavLink to="/" onClick={closeSidebar}>
            <span>Logout</span>
          </NavLink>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
