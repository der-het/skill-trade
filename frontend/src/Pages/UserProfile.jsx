import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { getUserProfile, getCurrentUser } from "../API/auth.api";
import { sendSkillRequest } from "../API/request.api";
import { toast } from "react-toastify";

import "./UserProfile.css";

export default function UserProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [sending, setSending] = useState(false);
  const [requestSent, setRequestSent] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const fetchCurrentUser = async () => {
    try {
      const response = await getCurrentUser();

      console.log("Current User:", response.data.user);

      setCurrentUser(response.data.user);
    } catch (error) {
      console.log(error);
    }
  };
  const handleSendRequest = async () => {
    try {
      const fetchCurrentUser = async () => {
        try {
          const response = await getCurrentUser();

          console.log("Current User:", response.data.user);
          toast.success("🎉 Skill request sent!");
          setCurrentUser(response.data.user);
        } catch (error) {
          console.log(error);
        }
      };
      if (!currentUser) {
        toast.error("Current user not loaded.");
        return;
      }

      if (!currentUser.teachSkills.length) {
        toast.error("Please add at least one teaching skill.");
        return;
      }

      if (!currentUser.learnSkills.length) {
        toast.error("Please add at least one learning skill.");
        return;
      }

      setSending(true);

      await sendSkillRequest({
        receiverId: user._id,
        teachSkill: currentUser.teachSkills[0],
        learnSkill: currentUser.learnSkills[0],
        message: "",
      });

      setRequestSent(true);
      toast.success("Skill request sent successfully.");
    } catch (error) {
      console.log(error.response?.data);

      toast.error(error.response?.data?.message || "Failed to send request.");
    } finally {
      setSending(false);
    }
  };

  useEffect(() => {
    fetchUser();
    fetchCurrentUser();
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
    <>
      <div className="back-section1">
        <button className="back-btn1" onClick={() => navigate("/desh")}>
          ← Back to Dashboard
        </button>
      </div>
      <div className="profile-page">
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

          <button
            className="message-btn"
            onClick={handleSendRequest}
            disabled={sending || requestSent}
          >
            {sending
              ? "Sending..."
              : requestSent
                ? "Request Sent"
                : "Send Skill Request"}
          </button>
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
    </>
  );
}
