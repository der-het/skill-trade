import { useState } from "react";
import "./Topbar.css";
import { useNavigate } from "react-router-dom";

import { FaSearch, FaBell, FaCog, FaBars } from "react-icons/fa";

const Topbar = ({ openSidebar, profile, onSearch, openSearch }) => {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setSearchText(value);
    onSearch(value);
  };

  return (
    <header className="topbar">
      {/* Left */}
      <div className="topbar-left">
        <button className="menu-btn" onClick={openSidebar}>
          <FaBars />
        </button>

        <div className="search-box">
          <FaSearch />

          <input
            type="text"
            placeholder="Search users..."
            value={searchText}
            onFocus={openSearch}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* Right */}
      <div className="topbar-right">
        <div className="icon-btn" onClick={() => navigate("/notifications")}>
          <FaBell />
          <span className="notification-dot"></span>
        </div>

        <div className="icon-btn" onClick={() => navigate("/settings")}>
          <FaCog />
        </div>

        <div className="profile" onClick={() => navigate("/settings")}>
          <img
            src={
              profile?.profileImage
                ? `http://localhost:5000/${profile.profileImage.replace(/\\/g, "/")}`
                : "https://i.pravatar.cc/150?img=12"
            }
            alt="Profile"
          />

          <div className="profile-info">
            <h4>{profile ? profile.fullName : "John Doe"}</h4>
            <p>{profile?.experienceLevel || "Skill Trader"}</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
