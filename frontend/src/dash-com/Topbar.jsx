// import React from "react";
// import "./Topbar.css";

// import {
//   FaSearch,
//   FaBell,
//   FaEnvelope,
//   FaCog,
//   FaBars,
// } from "react-icons/fa";

// const Topbar = ({ openSidebar }) => {
//   return (
//     <header className="topbar">

//       {/* Left */}
//       <div className="topbar-left">

//         {/* Mobile Menu Button */}
//         <button className="menu-btn" onClick={openSidebar}>
//           <FaBars />
//         </button>

//         <div className="search-box">
//           <FaSearch />

//           <input
//             type="text"
//             placeholder="Search courses, mentors..."
//           />
//         </div>

//       </div>

//       {/* Right */}
//       <div className="topbar-right">

//         <div className="icon-btn">
//           <FaBell />
//           <span className="notification-dot"></span>
//         </div>

//         <div className="icon-btn">
//           <FaEnvelope />
//         </div>

//         <div className="icon-btn">
//           <FaCog />
//         </div>

//         <div className="profile">

//           <img
//             src="https://i.pravatar.cc/150?img=12"
//             alt="Profile"
//           />

//           <div className="profile-info">
//             <h4>John Doe</h4>
//             <p>Frontend Developer</p>
//           </div>

//         </div>

//       </div>

//     </header>
//   );
// };

// export default Topbar;

import React from "react";
import "./Topbar.css";
import { useNavigate } from "react-router-dom";

import { FaSearch, FaBell, FaEnvelope, FaCog, FaBars } from "react-icons/fa";

const Topbar = ({ openSidebar, profile }) => {
  const navigate = useNavigate();
  return (
    <header className="topbar">
      {/* Left */}

      <div className="topbar-left">
        <button className="menu-btn" onClick={openSidebar}>
          <FaBars />
        </button>

        <div className="search-box">
          <FaSearch />

          <input type="text" placeholder="Search courses, mentors..." />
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
            <h4>{profile ? `${profile.fullName} ` : "John Doe"}</h4>

            <p>{profile?.experienceLevel || "Skill Trader"}</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
