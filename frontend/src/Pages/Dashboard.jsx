import { useEffect, useState } from "react";
import { getCurrentUser } from "../API/auth.api";
import { getBrowseUsers } from "../API/auth.api";
import { searchUsers } from "../API/auth.api";
import defaultProfile from "../../public/user-account.svg";
import "./Dashboard.css";
import SearchOverlay from "../dash-com/SearchOverlay";
// import { FaBookOpen, FaUsers, FaGraduationCap, FaBars } from "react-icons/fa";
import Sidebar from "../dash-com/Sidebar";
import Topbar from "../dash-com/Topbar";
import MentorCard from "../dash-com/MentorCard";
import Footer1 from "../Layout/Footer1";
import SpotlightCard from "../dash-com/SpotlightCard";

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [searchUsersList, setSearchUsersList] = useState([]);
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

            <SpotlightCard />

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
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
