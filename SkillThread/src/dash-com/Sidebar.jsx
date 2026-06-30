// import React from "react";
// import "./Sidebar.css";
// import { Link } from "react-router-dom";

// import {
//   FaThLarge,
//   FaSearch,
//   FaExchangeAlt,
//   FaRegHeart,
//   FaRegBell,
//   FaCog,
//   FaSignOutAlt,
//   FaQuestionCircle,
//   FaPlus,
// } from "react-icons/fa";

// const Sidebar = () => {
//   return (
//     <aside className="sidebar">

//       {/* Logo */}
//       <div className="sidebar-logo">
//         <div className="logo-circle"></div>

//         <div className="logo-text">
//           <h2>SkillThread</h2>
//           <p>Learning Platform</p>
//         </div>
//       </div>

//       {/* Menu */}
//       <ul className="sidebar-menu">
//         <li className="active">
//           <FaThLarge />
//           <Link to="/desh">
//             <span>Dashboard</span>
//           </Link>
//         </li>

//         <li>
//           <FaSearch />
//           <span>Browse Skills</span>
//         </li>

//         <li>
//           <FaExchangeAlt />
//           <span>Requests</span>
//         </li>

//         <li>
//           <FaRegHeart />
//           <span>Favorites</span>
//         </li>

//         <li>
//           <FaRegBell />
//           <span>Notifications</span>
//         </li>

//         <li>
//           <FaCog />
//           <span>Settings</span>
//         </li>
//       </ul>

//       {/* Bottom */}
//       <div className="sidebar-bottom">

//         <button className="share-btn">
//           <FaPlus />
//           <span>Share a New Skill</span>
//         </button>

//         <div className="help-item">
//           <FaQuestionCircle />
//           <span>Help Center</span>
//         </div>

//         <button className="logout-btn">
//           <FaSignOutAlt />
//           <Link to="/">
//             <span>Logout</span>
//           </Link>
//         </button>

//       </div>

//     </aside>
//   );
// };

// export default Sidebar;


import React from "react";
import "./Sidebar.css";
import { Link } from "react-router-dom";

import {
  FaThLarge,
  FaSearch,
  FaExchangeAlt,
  FaRegHeart,
  FaRegBell,
  FaCog,
  FaSignOutAlt,
  FaQuestionCircle,
  FaPlus,
  FaTimes,
} from "react-icons/fa";

const Sidebar = ({ open, closeSidebar }) => {
  return (
    <aside className={`sidebar ${open ? "show" : ""}`}>

      {/* Mobile Close Button */}
      <button
        className="close-sidebar"
        onClick={closeSidebar}
      >
        <FaTimes />
      </button>

      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo">
           <img src="/logo.png" alt="Logo" />
        </div>

        <div className="logo-text">
          <h2>SkillThread</h2>
          <p>Learning Platform</p>
        </div>
      </div>

      {/* Menu */}
      <ul className="sidebar-menu">

        <li className="active">
          <FaThLarge />
          <Link to="/desh" onClick={closeSidebar}>
            <span>Dashboard</span>
          </Link>
        </li>

        <li>
          <FaSearch />
          <Link to="/browser" onClick={closeSidebar}>
            <span>Browse Skills</span>
          </Link>
        </li>

        <li>
          <FaExchangeAlt />
          <Link to="/requests" onClick={closeSidebar}>
            <span>Requests</span>
          </Link>
        </li>

        <li>
          <FaRegHeart />
          <Link to="/favorites" onClick={closeSidebar}>
            <span>Favorites</span>
          </Link>
        </li>

        <li>
          <FaRegBell />
          <Link to="/notifications" onClick={closeSidebar}>
            <span>Notifications</span>
          </Link>
        </li>

        <li>
          <FaCog />
          <Link to="/settings" onClick={closeSidebar}>
            <span>Settings</span>
          </Link>
        </li>

      </ul>

      {/* Bottom */}
      <div className="sidebar-bottom">

        <button className="share-btn">
          <FaPlus />
          <span>Share a New Skill</span>
        </button>

        <div className="help-item">
          <FaQuestionCircle />
          <span>Help Center</span>
        </div>

        <button className="logout-btn">
          <FaSignOutAlt />
          <Link to="/" onClick={closeSidebar}>
            <span>Logout</span>
          </Link>
        </button>

      </div>

    </aside>
  );
};

export default Sidebar;