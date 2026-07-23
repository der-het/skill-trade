import { useState, useEffect } from "react";
import { getCurrentUser } from "../API/auth.api";
import { getFavoriteUsers } from "../API/favorite.api";
import ShareSkillModal from "../dash-com/ShareSkillModal";
import { useNavigate } from "react-router-dom";
import { FaUserPlus } from "react-icons/fa";

import Sidebar from "../dash-com/Sidebar";
import Topbar from "../dash-com/Topbar";
import FavoriteCard from "../fav-com/FavoriteCard";
import Footer1 from "../Layout/Footer1";

import "./Favorites.css";

const Favorites = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profile, setProfile] = useState(null);
  const [isShareSkillOpen, setIsShareSkillOpen] = useState(false);
  const [favorites, setFavorites] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Logged in user
        const profileResponse = await getCurrentUser();
        setProfile(profileResponse.data.user);

        // Favorite users
        const favoriteResponse = await getFavoriteUsers();
        setFavorites(favoriteResponse.data.data);

        console.log("Favorite Users:", favoriteResponse.data.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="dashboard-container4">
      <Sidebar
        open={sidebarOpen}
        closeSidebar={() => setSidebarOpen(false)}
        openShareSkillModal={() => setIsShareSkillOpen(true)}
      />

      <div className="dashboard-main4">
        <Topbar
          openSidebar={() => setSidebarOpen(true)}
          profile={profile}
          showSearch={false}
        />

        <div className="favorites-page4">
          <div className="favorites-header4">
            <h1>My Favorites</h1>
            <p>Your saved mentors will appear here.</p>
          </div>

          <div className="favorites-grid4">
            {favorites.length === 0 ? (
              <div
                className="find-mentor-card4"
                onClick={() => navigate("/browser")}
              >
                <div className="find-icon4">
                  <FaUserPlus />
                </div>

                <h2>Add Your Favorite Mentors</h2>

                <p>
                  Keep exploring new skills and
                  <br />
                  experts to save here.
                </p>
              </div>
            ) : (
              favorites.map((user) => (
                <FavoriteCard key={user._id} user={user} />
              ))
            )}
          </div>
        </div>

        <Footer1 />
        <ShareSkillModal
          open={isShareSkillOpen}
          onClose={() => setIsShareSkillOpen(false)}
        />
      </div>
    </div>
  );
};

export default Favorites;
