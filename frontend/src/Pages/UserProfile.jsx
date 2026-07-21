import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { getUserProfile } from "../API/auth.api";

import "./UserProfile.css";

export default function UserProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const response = await getUserProfile(id);
      setUser(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!user) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="profile-page">
      <div className="back-section">
        <button className="back-btn" onClick={() => navigate("/desh")}>
          ← Back to Dashboard
        </button>
      </div>
      {/* Header */}

      <div className="profile-header-card">
        <div className="profile-left">
          <img
            src={
              user.profileImage
                ? `http://localhost:5000/${user.profileImage.replace(/\\/g, "/")}`
                : "/user-account.svg"
            }
            alt={user.fullName}
            className="profile-avatar"
          />

          <div className="profile-details">
            <h1>{user.fullName}</h1>

            <div className="profile-meta">
              <span className="badge">{user.experienceLevel}</span>
            </div>
          </div>
        </div>

        <button className="message-btn">Send Message</button>
      </div>

      {/* Main */}

      <div className="profile-content">
        {/* Left */}

        <div className="left-column">
          <div className="section-card">
            <h2>📚 Skills I Can Teach</h2>

            <div className="skill-container">
              {user.teachSkills?.length ? (
                user.teachSkills.map((skill, index) => (
                  <span key={index} className="skill-chip">
                    {skill}
                  </span>
                ))
              ) : (
                <p>No teaching skills added.</p>
              )}
            </div>
          </div>

          <div className="section-card">
            <h2>🎯 Skills I Want To Learn</h2>

            <div className="skill-container">
              {user.learnSkills?.length ? (
                user.learnSkills.map((skill, index) => (
                  <span key={index} className="skill-chip">
                    {skill}
                  </span>
                ))
              ) : (
                <p>No learning skills added.</p>
              )}
            </div>
          </div>
        </div>

        {/* Right */}

        <div className="right-column">
          <div className="section-card">
            <h2>About</h2>

            <p className="about-text">
              {user.bio ||
                "This user hasn't added any information about themselves yet."}
            </p>
          </div>

          <div className="section-card">
            <h2>Profile Details</h2>

            <div className="info-row">
              <span>📍 City</span>

              <strong>{user.city || "N/A"}</strong>
            </div>

            <div className="info-row">
              <span>⭐ Experience</span>

              <strong>{user.experienceLevel}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
