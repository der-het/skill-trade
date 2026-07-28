import { useState, useEffect } from "react";
import { getCurrentUser } from "../API/auth.api";
import { searchUsers } from "../API/auth.api";
import SearchOverlay from "../dash-com/SearchOverlay";
import { addFavoriteUser } from "../API/favorite.api";
import ShareSkillModal from "../dash-com/ShareSkillModal";
import "./BrowseSkills.css";
import { getAllUsers } from "../API/user.api";
import Sidebar from "../dash-com/Sidebar";
import Topbar from "../dash-com/Topbar";
import MenCard from "../bro-com/MenCard";
import { sendSkillRequest } from "../API/request.api";
import { toast } from "react-toastify";

const BrowseSkills = () => {
  const [mentorList, setMentorList] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profile, setProfile] = useState(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [isShareSkillOpen, setIsShareSkillOpen] = useState(false);
  const [searchUsersList, setSearchUsersList] = useState([]);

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
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Logged in user
        const profileResponse = await getCurrentUser();
        setProfile(profileResponse.data.user);

        // Browse users
        const usersResponse = await getAllUsers();
        setMentorList(usersResponse.data.data);

        console.log("Browse Users:", usersResponse.data.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  const nextCard = () => {
    setMentorList((prev) => prev.slice(1));
  };

  // Left Swipe
  const handleSkip = () => {
    toast.info("Mentor Skipped", {
      className: "info-toast",
      icon: "⏭️",
    });

    nextCard();
  };

  // Bookmark Button
  const handleSave = () => {
    alert("Added to Favorites");
  };

  // Heart Button
  const handleApprove = async () => {
    try {
      const currentMentor = mentorList[0];

      if (!currentMentor) {
        return;
      }

      await addFavoriteUser(currentMentor._id);

      toast.success("Added to favorites ❤️");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add favorite.");
    }
  };

  // Swipe Right
  const handleSwipeRight = async () => {
    try {
      const currentMentor = mentorList[0];

      await sendSkillRequest({
        receiverId: currentMentor._id,
        teachSkill: profile.teachSkills[0],
        learnSkill: currentMentor.teachSkills[0],
      });

      toast.success("Skill request sent successfully! 🎉");

      nextCard();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to send request.");
    }
  };

  // Swipe Left
  const handleSwipeLeft = () => {
    toast.info("Mentor Skipped", {
      className: "info-toast",
      icon: "⏭️",
    });

    nextCard();
  };

  return (
    <div className="dashboard3">
      <Sidebar
        open={sidebarOpen}
        closeSidebar={() => setSidebarOpen(false)}
        openShareSkillModal={() => setIsShareSkillOpen(true)}
      />

      <div className="dashboard-main2">
        {/* Top Navbar */}
        <Topbar
          openSidebar={() => setSidebarOpen(true)}
          profile={profile}
          onSearch={handleSearch}
          openSearch={() => setIsSearchOpen(true)}
        />

        <div className="browse-page3">
          <div className="browse-center3">
            {mentorList.length > 0 ? (
              <MenCard
                mentor={mentorList[0]}
                onSkip={handleSkip}
                onSave={handleSave}
                onApprove={handleApprove}
                onSwipeRight={handleSwipeRight}
                onSwipeLeft={handleSwipeLeft}
              />
            ) : (
              <div className="empty-card3">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/7486/7486740.png"
                  alt=""
                />

                <h2>No More Mentors</h2>

                <p>You've already viewed every mentor.</p>

                <button onClick={() => window.location.reload()}>Reload</button>
              </div>
            )}
          </div>
        </div>
      </div>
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
  );
};

export default BrowseSkills;
