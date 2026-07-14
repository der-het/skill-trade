import React, { useState } from "react";
import "./Settings.css";

import Sidebar from "../dash-com/Sidebar";
import Topbar from "../dash-com/Topbar";
import Footer1 from "../Layout/Footer1";

import EditProfile from "../settings/EditProfile";
import Security from "../settings/Security";
import Privacy from "../settings/Privacy";
import NotificationSettings from "../settings/NotificationSettings";
import DeleteAccount from "../settings/DeleteAccount";

import {
  FaUser,
  FaLock,
  FaShieldAlt,
  FaBell,
} from "react-icons/fa";

const Settings = () => {
  const [activeTab, setActiveTab] = useState("profile");

  // Shared profile state
  const [profile, setProfile] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john@gmail.com",
    phone: "+91 9876543210",
    city: "Surat",
    headline: "Frontend Developer",
    bio: "Passionate about React.js and modern web development.",
    image: "https://i.pravatar.cc/300?img=12",
  });

  return (
    <div className="dashboard-layout6">
      <Sidebar />

      <div className="dashboard-main6">

        {/* Pass profile to Topbar */}
        <Topbar profile={profile} />

        <div className="settings-page6">

          <div className="settings-header6">
            <h1>Settings</h1>

            <p>
              Manage your account settings and preferences.
            </p>
          </div>

          <div className="settings-wrapper6">

            {/* Left Sidebar */}

            <div className="settings-sidebar6">

              <button
                className={activeTab === "profile" ? "active" : ""}
                onClick={() => setActiveTab("profile")}
              >
                <FaUser />
                Edit Profile
              </button>

              <button
                className={activeTab === "security" ? "active" : ""}
                onClick={() => setActiveTab("security")}
              >
                <FaLock />
                Security
              </button>

              <button
                className={activeTab === "privacy" ? "active" : ""}
                onClick={() => setActiveTab("privacy")}
              >
                <FaShieldAlt />
                Privacy
              </button>

              <button
                className={activeTab === "notifications" ? "active" : ""}
                onClick={() => setActiveTab("notifications")}
              >
                <FaBell />
                Notification Settings
              </button>

            </div>

            {/* Right Content */}

            <div className="settings-content6">

              {activeTab === "profile" && (
                <EditProfile
                  profile={profile}
                  setProfile={setProfile}
                />
              )}

              {activeTab === "security" && (
                <Security />
              )}

              {activeTab === "privacy" && (
                <Privacy />
              )}

              {activeTab === "notifications" && (
                <NotificationSettings />
              )}

              <DeleteAccount />

            </div>

          </div>

        </div>

        <Footer1 />

      </div>
    </div>
  );
};

export default Settings;