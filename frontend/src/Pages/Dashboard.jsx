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

import MentorCard from "../dash-com/MentorCard";
import Footer1 from "../Layout/Footer1";
import SpotlightCard from "../dash-com/SpotlightCard";

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="dashboard2">

      {/* Mobile Menu Button */}
     

      {/* Sidebar */}
      <Sidebar
        open={sidebarOpen}
        closeSidebar={() => setSidebarOpen(false)}
      />

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay2"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Main Content */}
      <div className="dashboard-main2">

        {/* Top Navbar */}
        <Topbar />

        <div className="dashboard-content2">

          {/* Welcome */}
          <div className="welcome-section2">

            <div>
              <h1>Welcome Back 👋</h1>
              <p>
                Continue learning and improve your skills today.
              </p>
            </div>

            

          </div>

          {/* Mentors */}
          <div className="section2">

            <div className="section-title2">
              <h2>Top Mentors</h2>
          
            </div>

            <div className="mentor-grid2">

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