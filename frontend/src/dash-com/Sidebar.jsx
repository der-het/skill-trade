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
//   FaTimes,
// } from "react-icons/fa";

// const Sidebar = ({ open, closeSidebar }) => {
//   return (
//     <aside className={`sidebar ${open ? "show" : ""}`}>

//       {/* Mobile Close Button */}
//       <button
//         className="close-sidebar"
//         onClick={closeSidebar}
//       >
//         <FaTimes />
//       </button>

//       {/* Logo */}
//       <div className="sidebar-logo">
//         <div className="logo">
//            <img src="/logo.png" alt="Logo" />
//         </div>

//         <div className="logo-text">
//           <h2>SkillThread</h2>
//           <p>Learning Platform</p>
//         </div>
//       </div>

//       {/* Menu */}
//       <ul className="sidebar-menu">

//         <li className="active">
//           <FaThLarge />
//           <Link to="/desh" onClick={closeSidebar}>
//             <span>Dashboard</span>
//           </Link>
//         </li>

//         <li>
//           <FaSearch />
//           <Link to="/browser" onClick={closeSidebar}>
//             <span>Browse Skills</span>
//           </Link>
//         </li>

//         <li>
//           <FaExchangeAlt />
//           <Link to="/requests" onClick={closeSidebar}>
//             <span>Requests</span>
//           </Link>
//         </li>

//         <li>
//           <FaRegHeart />
//           <Link to="/favorites" onClick={closeSidebar}>
//             <span>Favorites</span>
//           </Link>
//         </li>

//         <li>
//           <FaRegBell />
//           <Link to="/notifications" onClick={closeSidebar}>
//             <span>Notifications</span>
//           </Link>
//         </li>

//         <li>
//           <FaCog />
//           <Link to="/settings" onClick={closeSidebar}>
//             <span>Settings</span>
//           </Link>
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
//           <Link to="/" onClick={closeSidebar}>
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
import { NavLink } from "react-router-dom";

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
            to="/notifications"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
            onClick={closeSidebar}
          >
            <FaRegBell />
            <span>Notifications</span>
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
          <NavLink to="/" onClick={closeSidebar}>
            <span>Logout</span>
          </NavLink>
        </button>

      </div>

    </aside>
  );
};

export default Sidebar;