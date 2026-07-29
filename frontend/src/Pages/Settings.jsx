import { useState, useEffect } from "react";
import ShareSkillModal from "../dash-com/ShareSkillModal";
import { getCurrentUser } from "../API/auth.api";
import "./Settings.css";

import Sidebar from "../dash-com/Sidebar";
import Topbar from "../dash-com/Topbar";
import Footer1 from "../Layout/Footer1";

import EditProfile from "../settings/EditProfile";
import Security from "../settings/Security";
import DeleteAccount from "../settings/DeleteAccount";

import { FaUser, FaLock, FaTrash } from "react-icons/fa";

const Settings = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [profile, setProfile] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isShareSkillOpen, setIsShareSkillOpen] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await getCurrentUser();
        setProfile(response.data.user);
        console.log(response.data.user);
      } catch (error) {
        console.error("Failed to fetch profile:", error);
      }
    };

    fetchProfile();
  }, []);

  return (
    <div className="dashboard-layout6">
      <Sidebar
        open={sidebarOpen}
        closeSidebar={() => setSidebarOpen(true)}
        openShareSkillModal={() => setIsShareSkillOpen(false)}
      />
      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay6"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
      <div className="dashboard-main6">
        {/* Added openSidebar handler to Topbar */}
        <Topbar 
          profile={profile} 
          openSidebar={() => setSidebarOpen(true)}
          toggleSidebar={() => setSidebarOpen(true)} 
        />

        <div className="settings-page6">
          {/* Header */}
          <div className="settings-header6">
            <h1>Settings</h1>
            <p>Manage your account settings and preferences.</p>
          </div>

          <div className="settings-wrapper6">
            {/* Left Sidebar */}
            <div className="settings-sidebar6">
              <button
                className={activeTab === "profile" ? "active" : ""}
                onClick={() => setActiveTab("profile")}
              >
                <FaUser />
                <span>Edit Profile</span>
              </button>

              <button
                className={activeTab === "security" ? "active" : ""}
                onClick={() => setActiveTab("security")}
              >
                <FaLock />
                <span>Security</span>
              </button>

              <button
                className={
                  activeTab === "delete" ? "active delete-btn" : "delete-btn"
                }
                onClick={() => setActiveTab("delete")}
              >
                <FaTrash />
                <span>Delete Account</span>
              </button>
            </div>

            {/* Right Content */}
            <div className="settings-content6">
              {activeTab === "profile" && profile && (
                <EditProfile profile={profile} setProfile={setProfile} />
              )}

              {activeTab === "security" && <Security />}

              {activeTab === "delete" && <DeleteAccount />}
            </div>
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

export default Settings;