import { useEffect, useState } from "react";
import { getCurrentUser } from "../API/auth.api";
import { getBrowseUsers } from "../API/auth.api";
import defaultProfile from "../../public/user-account.svg";
import "./Dashboard.css";
import { FaBookOpen, FaUsers, FaGraduationCap, FaBars } from "react-icons/fa";
import Sidebar from "../dash-com/Sidebar";
import Topbar from "../dash-com/Topbar";
import MentorCard from "../dash-com/MentorCard";
import Footer1 from "../Layout/Footer1";
import SpotlightCard from "../dash-com/SpotlightCard";

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [profile, setProfile] = useState(null);
  const [users, setUsers] = useState([]);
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
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await getBrowseUsers();

        console.log(response.data);
        setUsers(response.data.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="dashboard2">
      {/* Mobile Menu Button */}

      {/* Sidebar */}
      <Sidebar open={sidebarOpen} closeSidebar={() => setSidebarOpen(false)} />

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
        <Topbar openSidebar={() => setSidebarOpen(true)} profile={profile} />

        <div className="dashboard-content2">
          {/* Welcome */}
          <div className="welcome-section2">
            <div>
              <h1>Welcome Back 👋</h1>
              <p>Continue learning and improve your skills today.</p>
            </div>
          </div>

          {/* Mentors */}
          <div className="section2">
            <div className="section-title2">
              <h2>other user you like </h2>
            </div>

            <div className="mentor-grid2">
              {users.map((user) => (
                <MentorCard
                  key={user._id}
                  image={
                    user.profileImage
                      ? `http://localhost:5000/${user.profileImage.replace(/\\/g, "/")}`
                      : defaultProfile
                  }
                  name={user.fullName}
                />
              ))}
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
