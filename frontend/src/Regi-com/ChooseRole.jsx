import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { updateProfile } from "../api/profile.api";
import {
  FaArrowLeft,
  FaCamera,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";

import "./ChooseRole.css";
import ProgressHeader from "./ProgressHeader";

export default function ChooseRole() {
  const navigate = useNavigate();

  const fileInputRef = useRef(null);

  const [profile, setProfile] = useState({
    image: "",
    imageFile: null,
    bio: "",
    city: "",
  });

  const handlePhotoClick = () => {
    fileInputRef.current.click();
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setProfile((prev) => ({
      ...prev,
      imageFile: file,
    }));

    const reader = new FileReader();

    reader.onload = () => {
      setProfile((prev) => ({
        ...prev,
        image: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  const handleBioChange = (e) => {
    setProfile((prev) => ({
      ...prev,
      bio: e.target.value,
    }));
  };

  const handleCityChange = (e) => {
    setProfile((prev) => ({
      ...prev,
      city: e.target.value,
    }));
  };

  const handleNext = async () => {
    try {
      const formData = new FormData();

      formData.append("bio", profile.bio);
      formData.append("city", profile.city);

      if (profile.imageFile) {
        formData.append("profileImage", profile.imageFile);
      }

      await updateProfile(formData);

      navigate("/teach");
    } catch (error) {
      console.error(error.response?.data);
      alert(error.response?.data?.message || "Failed to update profile");
    }
  };

  return (
    <div className="onboarding-page">
      <h1 className="logo">SkillThread</h1>

      <p className="subtitle">Let's craft your unique journey</p>
      <br />

      <ProgressHeader step={1} title="PROFILE SETUP" />

      <div className="card">
        <div className="profile-upload">
          <div className="upload-wrapper">
            <div className="upload-circle" onClick={handlePhotoClick}>
              {profile.image ? (
                <img
                  src={profile.image}
                  alt="Profile"
                  className="profile-preview"
                />
              ) : (
                <FaCamera className="camera-icon" />
              )}
            </div>

            <div className="edit-icon" onClick={handlePhotoClick}>
              ✎
            </div>
          </div>

          <input
            type="file"
            accept="image/*"
            hidden
            ref={fileInputRef}
            onChange={handleImageChange}
          />

          <p>Upload Profile Photo</p>
        </div>

        <div className="input-group">
          <label>Professional Bio</label>

          <textarea
            rows="5"
            placeholder="Tell the community about your expertise and interests..."
            value={profile.bio}
            onChange={handleBioChange}
          />
        </div>

        <div className="input-group">
          <label>Your City</label>

          <div className="input-icon">
            <FaMapMarkerAlt />

            <input
              type="text"
              placeholder="e.g. San Francisco, CA"
              value={profile.city}
              onChange={handleCityChange}
            />
          </div>
        </div>

        <div className="button-area">
          <div className="top-back" onClick={() => navigate(-1)}>
            <FaArrowLeft />
            <span>Back</span>
          </div>

          <button className="next-btn" onClick={handleNext}>
            Next Step
            <FaArrowRight />
          </button>
        </div>
      </div>

      <p className="login">
        Already have an account?
        <span onClick={() => navigate("/login")}> Log In</span>
      </p>
    </div>
  );
}
