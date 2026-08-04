// import { useState, useEffect } from "react";
// import { getCurrentUser } from "../API/auth.api";
// import "./Notification.css";

// import Sidebar from "../dash-com/Sidebar";
// import Topbar from "../dash-com/Topbar";
// import Footer1 from "../Layout/Footer1";

// // import notifications from "../data/notification";

// import {
//   FaBell,
//   FaCheckCircle,
//   FaUserPlus,
//   FaMagic,
//   FaCalendarAlt,
//   FaFilter,
//   FaChevronDown,
// } from "react-icons/fa";

// const Notification = () => {
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [profile, setProfile] = useState(null);

//   useEffect(() => {
//     const fetchProfile = async () => {
//       try {
//         const response = await getCurrentUser();
//         setProfile(response.data.user);
//         console.log("Profile API:", response.data);
//       } catch (error) {
//         console.error(error);
//       }
//     };
//     fetchProfile();
//   }, []);

//   const getIcon = (type) => {
//     switch (type) {
//       case "match":
//         return <FaMagic />;

//       case "request":
//         return <FaUserPlus />;

//       case "accepted":
//         return <FaCheckCircle />;

//       default:
//         return <FaBell />;
//     }
//   };

//   return (
//     <div className="dashboard-layout5">
//       <Sidebar open={sidebarOpen} closeSidebar={() => setSidebarOpen(false)} />

//       <div className="dashboard-main5">
//         <Topbar openSidebar={() => setSidebarOpen(true)} profile={profile} />

//         <div className="notification-page5">
//           {/* Header */}
//           <div className="notification-header5">
//             <div>
//               <h1>Activity Timeline</h1>
//               <p>Track your skill swaps, requests and community engagement.</p>
//             </div>

//             <div className="notification-actions5">
//               <button className="mark-btn5">Mark all as read</button>

//               <button className="filter-btn5">
//                 <FaFilter />
//                 <span>Filter</span>
//               </button>
//             </div>
//           </div>

//           {/* Timeline */}
//           {/* Timeline */}

//           {notifications.length === 0 ? (
//             <div className="notification-empty5">
//               <div className="empty-icon5">
//                 <FaBell />
//               </div>

//               <h2>No Notifications Yet</h2>

//               <p>
//                 You don't have any notifications yet.
//                 <br />
//                 Requests, skill matches and updates will appear here.
//               </p>
//             </div>
//           ) : (
//             <>
//               <div className="timeline5">
//                 {notifications.map((item) => (
//                   <div className="timeline-item5" key={item.id}>
//                     <div className="timeline-icon5">{getIcon(item.type)}</div>

//                     <div className="notification-card5">
//                       <div className="card-top5">
//                         <span className={`badge5 ${item.type}`}>
//                           {item.badge}
//                         </span>

//                         <span className="time5">{item.time}</span>
//                       </div>

//                       <h3>{item.title}</h3>

//                       <p>{item.message}</p>

//                       {item.type === "match" && (
//                         <div className="card-buttons5">
//                           <button className="primary-btn5">View Profile</button>

//                           <button className="secondary-btn5">Dismiss</button>
//                         </div>
//                       )}

//                       {item.type === "request" && (
//                         <div className="card-buttons5">
//                           <button className="primary-btn5">
//                             Accept Request
//                           </button>

//                           <button className="secondary-btn5">Decline</button>
//                         </div>
//                       )}

//                       {item.type === "accepted" && (
//                         <div className="card-buttons5">
//                           <button className="primary-btn5">
//                             <FaCalendarAlt />
//                             Schedule Session
//                           </button>
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               <div className="load-more5">
//                 <button>
//                   View Older Activity
//                   <FaChevronDown />
//                 </button>
//               </div>
//             </>
//           )}
//         </div>

//         <Footer1 />
//       </div>
//     </div>
//   );
// };

// export default Notification;
