import { useEffect, useState } from "react";
import { getCurrentUser } from "../API/auth.api";
import { getBrowseUsers } from "../API/auth.api";
import { searchUsers } from "../API/auth.api";
import defaultProfile from "../../public/user-account.svg";
import "./Dashboard.css";
import ShareSkillModal from "../dash-com/ShareSkillModal";
import SearchOverlay from "../dash-com/SearchOverlay";
import { getDashboardStatistics } from "../API/dashboard.api";

import Sidebar from "../dash-com/Sidebar";
import Topbar from "../dash-com/Topbar";
import MentorCard from "../dash-com/MentorCard";
import Footer1 from "../Layout/Footer1";
import SkillInsightCard from "../../src/dash-com/SkillInsightCard";

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [searchUsersList, setSearchUsersList] = useState([]);
  const [profile, setProfile] = useState(null);
  const [isShareSkillOpen, setIsShareSkillOpen] = useState(false);
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({
    favorites: 0,
    sentRequests: 0,
    receivedRequests: 0,
    completedExchanges: 0,
  });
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
  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        const response = await getDashboardStatistics();

        setStats(response.data.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchDashboardStats();
  }, []);

  const handleSearch = async (value) => {
    setSearch(value);

    try {
      if (!value.trim()) {
        setSearchUsersList([]);
        return;
      }

      const response = await searchUsers(value);
      setSearchUsersList(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="dashboard2">
      {/* Mobile Menu Button */}

      {/* Sidebar */}
      <Sidebar
        open={sidebarOpen}
        closeSidebar={() => setSidebarOpen(false)}
        openShareSkillModal={() => setIsShareSkillOpen(true)}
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
        <Topbar
          openSidebar={() => setSidebarOpen(true)}
          profile={profile}
          onSearch={handleSearch}
          openSearch={() => setIsSearchOpen(true)}
        />

        <div className="dashboard-content2">
          {/* Welcome */}
          <div className="welcome-section2">
            <div>
              <h1>Welcome Back 👋</h1>
              <p>Continue learning and improve your skills today.</p>
            </div>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <span>❤️</span>
              <h3>{stats.favorites}</h3>
              <p>Favorites</p>
            </div>

            <div className="stat-card">
              <span>📤</span>
              <h3>{stats.sentRequests}</h3>
              <p>Sent</p>
            </div>

            <div className="stat-card">
              <span>📥</span>
              <h3>{stats.receivedRequests}</h3>
              <p>Received</p>
            </div>

            <div className="stat-card">
              <span>⭐</span>
              <h3>{stats.completedExchanges}</h3>
              <p>Completed</p>
            </div>
          </div>

          {/* Mentors */}
          <div className="section2">
            <div className="section-title2">
              <h2>other user you like </h2>
            </div>

            <div className="mentor-grid2">
              {users.slice(0, 3).map((user) => (
                <MentorCard
                  key={user._id}
                  userId={user._id}
                  image={
                    user.profileImage
                      ? `http://localhost:5000/${user.profileImage.replace(/\\/g, "/")}`
                      : defaultProfile
                  }
                  name={user.fullName}
                  city={user.city}
                  teachSkills={user.teachSkills}
                  experience={user.experienceLevel}
                />
              ))}
            </div>

            <SkillInsightCard />

            <Footer1 />
            <SearchOverlay
              isOpen={isSearchOpen}
              users={searchUsersList}
              searchValue={search}
              onSearch={handleSearch}
              onClose={() => {
                setIsSearchOpen(false);
                setSearch("");
                setSearchUsersList([]);
              }}
            />
            <ShareSkillModal
              open={isShareSkillOpen}
              onClose={() => setIsShareSkillOpen(false)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
