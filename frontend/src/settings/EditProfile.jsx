import { useState, useEffect, useRef } from "react";
import { toast } from "react-toastify";
import { updateSettingsProfile } from "../API/profile.api";
import "./EditProfile.css";
import { FaCamera, FaTimes, FaSave } from "react-icons/fa";

const EditProfile = ({ profile, setProfile }) => {
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    bio: "",
    profileImage: "",
    imagePreview: "",
  });

  useEffect(() => {
    if (profile) {
      setFormData({
        ...profile,
        imagePreview: "",
      });
    }
  }, [profile]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handlePhotoClick = () => {
    fileInputRef.current.click();
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setFormData((prev) => ({
      ...prev,
      profileImage: file,
      imagePreview: URL.createObjectURL(file),
    }));
  };

  const handleCancel = () => {
    if (profile) {
      setFormData({
        ...profile,
        imagePreview: "",
      });
    }
  };

  const handleSave = async () => {
    try {
      const data = new FormData();

      data.append("fullName", formData.fullName);
      data.append("phone", formData.phone);
      data.append("city", formData.city);
      data.append("bio", formData.bio);

      if (formData.profileImage instanceof File) {
        data.append("profileImage", formData.profileImage);
      }

      const response = await updateSettingsProfile(data);

      setProfile(response.data.data);

      setFormData({
        ...response.data.data,
        imagePreview: "",
      });

      toast.success("Profile updated successfully!", {
        className: "success-toast",
        icon: "🎉",
      });
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || "Failed to update profile!",
        {
          className: "error-toast",
          icon: "❌",
        },
      );
    }
  };

  return (
    <div className="edit-profile">
      <div className="profile-card">
        <div className="profile-header">
          <div>
            <h2>Edit Profile</h2>
            <p>Manage your public profile information.</p>
          </div>
        </div>

        <div className="profile-photo-section">
          <div className="profile-image">
            <img
              src={
                formData.imagePreview
                  ? formData.imagePreview
                  : formData.profileImage
                    ? `http://localhost:5000/${formData.profileImage.replace(
                        /\\/g,
                        "/",
                      )}`
                    : "/user-account.svg"
              }
              alt="Profile"
            />

            <button
              type="button"
              className="camera-btn"
              onClick={handlePhotoClick}
            >
              <FaCamera />
            </button>
          </div>

          <div className="profile-photo-info">
            <h3>Profile Picture</h3>

            <p>
              Upload JPG, PNG or WEBP image.
              <br />
              Maximum file size 5 MB.
            </p>

            <button
              type="button"
              className="change-photo-btn"
              onClick={handlePhotoClick}
            >
              Change Photo
            </button>

            <input
              type="file"
              hidden
              accept="image/*"
              ref={fileInputRef}
              onChange={handleImageChange}
            />
          </div>
        </div>

        <div className="profile-form">
          <div className="form-group full-width">
            <label>Full Name</label>

            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group full-width">
            <label>Email</label>

            <input type="email" name="email" value={formData.email} readOnly />
          </div>

          <div className="form-group">
            <label>Phone Number</label>

            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>City</label>

            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
            />
          </div>

          <div className="form-group full-width">
            <label>Bio</label>

            <textarea
              rows="5"
              name="bio"
              value={formData.bio}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="profile-buttons">
          <button type="button" className="cancel-btn" onClick={handleCancel}>
            <FaTimes />
            <span>Cancel</span>
          </button>

          <button type="button" className="save-btn" onClick={handleSave}>
            <FaSave />
            <span>Save Changes</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
