import { useState, useEffect } from "react";
import { getCurrentUser } from "../API/auth.api";
import { useNavigate } from "react-router-dom";
import { FaUserPlus } from "react-icons/fa";

import Sidebar from "../dash-com/Sidebar";
import Topbar from "../dash-com/Topbar";

import "./Favorites.css";
import Footer1 from "../Layout/Footer1";

const Favorites = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profile, setProfile] = useState(null);
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await getCurrentUser();
        setProfile(response.data.user);
        console.log("Profile API:", response.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchProfile();
  }, []);

  const navigate = useNavigate();

  return (
    <div className="dashboard-container4">
      <Sidebar open={sidebarOpen} closeSidebar={() => setSidebarOpen(false)} />

      <div className="dashboard-main4">
        <Topbar openSidebar={() => setSidebarOpen(true)} profile={profile} />

        <div className="favorites-page4">
          <div className="favorites-header4">
            <h1>My Favorites</h1>
            <p>Your saved mentors will appear here.</p>
          </div>

          <div className="favorites-grid4">
            <div
              className="find-mentor-card4"
              onClick={() => navigate("/browser")}
            >
              <div className="find-icon4">
                <FaUserPlus />
              </div>

              <h2>Add Your Favrorite Mentors</h2>

              <p>
                Keep exploring new skills and
                <br />
                experts to save here.
              </p>
            </div>
          </div>
        </div>
        <Footer1 />
      </div>
    </div>
  );
};

export default Favorites;
