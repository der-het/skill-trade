// import React from "react";
// import "./Dashboard.css";

// import {
//   FaBookOpen,
//   FaUsers,
//   FaGraduationCap,
// } from "react-icons/fa";

// import Sidebar from "../dash-com/Sidebar";
// import Topbar from "../dash-com/Topbar";
// import StatCard from "../dash-com/StatCard";
// import MentorCard from "../dash-com/MentorCard";
// import Footer1 from "../Layout/Footer1";
// import SpotlightCard from "../dash-com/SpotlightCard";


// const Dashboard = () => {
//   return (
//     <div className="dashboard">

//       {/* Sidebar */}
//       <Sidebar/>

//       {/* Main Content */}
//       <div className="dashboard-main">

//         {/* Top Navbar */}
//         <Topbar/>

//         <div className="dashboard-content">

//           {/* Welcome */}

//           <div className="welcome-section">

//             <div>
//               <h1>Welcome Back 👋</h1>
//               <p>
//                 Continue learning and improve your skills today.
//               </p>
//             </div>

//             <button className="dashboard-btn">
//               Continue Learning
//             </button>

//           </div>

//           {/* Statistics */}

//           <div className="stats-grid">

            
//             <StatCard
//               icon={<FaBookOpen />}
//               title="Courses"
//               value="24"
//               growth="12%"
//               color="#6C63FF"
//             />

//             <StatCard
//               icon={<FaGraduationCap />}
//               title="Completed"
//               value="18"
//               growth="8%"
//               color="#2ECC71"
//             />

//             <StatCard
//               icon={<FaUsers />}
//               title="Mentors"
//               value="14"
//               growth="15%"
//               color="#FF9F43"
//             />

//           </div>

//           {/* Courses */}

          

//           {/* Mentors */}

//           <div className="section">

//             <div className="section-title">

//               <h2>Top Mentors</h2>

//               <button>View All</button>

//             </div>

//             <div className="mentor-grid">

              
//               <MentorCard
//                 image="https://i.pravatar.cc/150?img=11"
//                 name="John Carter"
//                 role="React Developer"
//                 students="1.2K"
//                 rating="4.9"
//               />

//               <MentorCard
//                 image="https://i.pravatar.cc/150?img=32"
//                 name="Sarah Wilson"
//                 role="UI Designer"
//                 students="920"
//                 rating="4.8"
//               />

//               <MentorCard
//                 image="https://i.pravatar.cc/150?img=44"
//                 name="David Lee"
//                 role="NodeJS Mentor"
//                 students="1.5K"
//                 rating="5.0"
//               />

//             </div>
//             <SpotlightCard/>
//             <Footer1/>

//           </div>

//         </div>

//       </div>
      

//     </div>
//   );
// };

// export default Dashboard;


import React, { useState } from "react";
import "./Dashboard.css";

import {
  FaBookOpen,
  FaUsers,
  FaGraduationCap,
  FaBars,
} from "react-icons/fa";

import Sidebar from "../dash-com/Sidebar";
import Topbar from "../dash-com/Topbar";
import StatCard from "../dash-com/StatCard";
import MentorCard from "../dash-com/MentorCard";
import Footer1 from "../Layout/Footer1";
import SpotlightCard from "../dash-com/SpotlightCard";

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="dashboard">

      {/* Mobile Menu Button */}
      <button
        className="mobile-menu-btn"
        onClick={() => setSidebarOpen(true)}
      >
        <FaBars />
      </button>

      {/* Sidebar */}
      <Sidebar
        open={sidebarOpen}
        closeSidebar={() => setSidebarOpen(false)}
      />

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Main Content */}
      <div className="dashboard-main">

        {/* Top Navbar */}
        <Topbar />

        <div className="dashboard-content">

          {/* Welcome */}
          <div className="welcome-section">

            <div>
              <h1>Welcome Back 👋</h1>
              <p>
                Continue learning and improve your skills today.
              </p>
            </div>

            <button className="dashboard-btn">
              Continue Learning
            </button>

          </div>

          {/* Statistics */}
          <div className="stats-grid">

            <StatCard
              icon={<FaBookOpen />}
              title="Courses"
              value="24"
              growth="12%"
              color="#6C63FF"
            />

            <StatCard
              icon={<FaGraduationCap />}
              title="Completed"
              value="18"
              growth="8%"
              color="#2ECC71"
            />

            <StatCard
              icon={<FaUsers />}
              title="Mentors"
              value="14"
              growth="15%"
              color="#FF9F43"
            />

          </div>

          {/* Mentors */}
          <div className="section">

            <div className="section-title">
              <h2>Top Mentors</h2>
              <button>View All</button>
            </div>

            <div className="mentor-grid">

              <MentorCard
                image="https://i.pravatar.cc/150?img=11"
                name="John Carter"
                role="React Developer"
                students="1.2K"
                rating="4.9"
              />

              <MentorCard
                image="https://i.pravatar.cc/150?img=32"
                name="Sarah Wilson"
                role="UI Designer"
                students="920"
                rating="4.8"
              />

              <MentorCard
                image="https://i.pravatar.cc/150?img=44"
                name="David Lee"
                role="NodeJS Mentor"
                students="1.5K"
                rating="5.0"
              />

            </div>

            <SpotlightCard />

            <Footer1 />

          </div>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;