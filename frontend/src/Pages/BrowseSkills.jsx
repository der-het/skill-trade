import { useState, useEffect } from "react";
import { getCurrentUser } from "../API/auth.api";
import mentors from "../data/mentors";
import "./BrowseSkills.css";

import Sidebar from "../dash-com/Sidebar";
import Topbar from "../dash-com/Topbar";
import MenCard from "../bro-com/MenCard";

const BrowseSkills = () => {
  const [mentorList, setMentorList] = useState(mentors);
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

  const nextCard = () => {
    setMentorList((prev) => prev.slice(1));
  };

  // Left Swipe
  const handleSkip = () => {
    alert("Mentor Skipped");
    nextCard();
  };

  // Bookmark Button
  const handleSave = () => {
    alert("Added to Favorites");
  };

  // Heart Button
  const handleApprove = () => {
    alert("Mentor Approved");
    nextCard();
  };

  // Swipe Right
  const handleSwipeRight = () => {
    alert("Mentor Approved & Added to Favorites");
    nextCard();
  };

  // Swipe Left
  const handleSwipeLeft = () => {
    alert("Mentor Skipped");
    nextCard();
  };

  return (
    <div className="dashboard3">
      <Sidebar open={sidebarOpen} closeSidebar={() => setSidebarOpen(false)} />

      <div className="dashboard-main2">
        {/* Top Navbar */}
        <Topbar openSidebar={() => setSidebarOpen(true)} profile={profile} />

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

                <button onClick={() => setMentorList(mentors)}>Reload</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrowseSkills;
