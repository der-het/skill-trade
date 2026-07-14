import React, { useState } from "react";
import "./Privacy.css";
import {
  FaUserShield,
  FaGlobe,
  FaUserFriends,
  FaEyeSlash,
} from "react-icons/fa";

const Privacy = () => {
  const [profileVisibility, setProfileVisibility] = useState("Everyone");

  const [settings, setSettings] = useState({
    showEmail: false,
    showPhone: false,
    showLocation: true,
    allowMessages: true,
    searchEngine: false,
  });

  const handleToggle = (key) => {
    setSettings({
      ...settings,
      [key]: !settings[key],
    });
  };

  return (
    <div className="privacy-page">
      <div className="privacy-card">
        <div className="privacy-header">
          <h2>
            <FaUserShield />
            Privacy Settings
          </h2>

          <p>Control what information other users can see.</p>
        </div>

        <div className="privacy-box">
          <div className="privacy-title">
            <FaGlobe />

            <div>
              <h3>Profile Visibility</h3>
              <p>Choose who can view your profile.</p>
            </div>
          </div>

          <select
            value={profileVisibility}
            onChange={(e) => setProfileVisibility(e.target.value)}
          >
            <option>Everyone</option>
            <option>Only Connections</option>
            <option>Private</option>
          </select>
        </div>

        <div className="privacy-box">
          <div className="privacy-title">
            <FaUserFriends />

            <div>
              <h3>Show Email</h3>
              <p>Allow others to view your email.</p>
            </div>
          </div>

          <label className="switch">
            <input
              type="checkbox"
              checked={settings.showEmail}
              onChange={() => handleToggle("showEmail")}
            />

            <span className="slider"></span>
          </label>
        </div>

        <div className="privacy-box">
          <div className="privacy-title">
            <FaUserFriends />

            <div>
              <h3>Show Phone Number</h3>
              <p>Allow others to view your phone.</p>
            </div>
          </div>

          <label className="switch">
            <input
              type="checkbox"
              checked={settings.showPhone}
              onChange={() => handleToggle("showPhone")}
            />

            <span className="slider"></span>
          </label>
        </div>

        <div className="privacy-box">
          <div className="privacy-title">
            <FaUserFriends />

            <div>
              <h3>Show Location</h3>
              <p>Display your city publicly.</p>
            </div>
          </div>

          <label className="switch">
            <input
              type="checkbox"
              checked={settings.showLocation}
              onChange={() => handleToggle("showLocation")}
            />

            <span className="slider"></span>
          </label>
        </div>

        <div className="privacy-box">
          <div className="privacy-title">
            <FaEyeSlash />

            <div>
              <h3>Hide From Search Engines</h3>
              <p>Prevent search engines from indexing your profile.</p>
            </div>
          </div>

          <label className="switch">
            <input
              type="checkbox"
              checked={settings.searchEngine}
              onChange={() => handleToggle("searchEngine")}
            />

            <span className="slider"></span>
          </label>
        </div>

        <button className="privacy-save">Save Privacy Settings</button>
      </div>
    </div>
  );
};

export default Privacy;
