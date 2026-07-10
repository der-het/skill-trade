
import "./ATopBar.css";

import {
  FaSearch,
  FaBell,
  FaCog,
  FaMoon,
} from "react-icons/fa";

function ATopBar() {
  return (
    <header className="topbar">

      <div className="topbar-search">
        <FaSearch className="search-icon" />

        <input
          type="text"
          placeholder="Search for users, skills, reports..."
        />
      </div>

      <div className="topbar-icons">

        <button className="icon-btn">
          <FaBell />
          <span className="notification-dot"></span>
        </button>

        <button className="icon-btn">
          <FaCog />
        </button>

        <button className="icon-btn">
          <FaMoon />
        </button>

      </div>

    </header>
  );
}

export default ATopBar;