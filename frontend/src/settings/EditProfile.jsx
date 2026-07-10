// import React, { useRef } from "react";
// import "./EditProfile.css";
// import { FaCamera, FaTimes, FaSave } from "react-icons/fa";

// const EditProfile = ({ profile, setProfile }) => {
//   const fileInputRef = useRef(null);

//   const handleChange = (e) => {
//     setProfile({
//       ...profile,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handlePhotoClick = () => {
//     fileInputRef.current.click();
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];

//     if (file) {
//       const imageUrl = URL.createObjectURL(file);

//       setProfile({
//         ...profile,
//         image: imageUrl,
//       });
//     }
//   };

//   const handleCancel = () => {
//     console.log("Cancelled");
//   };

//   const handleSave = () => {
//     console.log(profile);
//   };

//   return (
//     <div className="edit-profile">
//       <div className="profile-card">
//         {/* Header */}

//         <div className="profile-header">
//           <div>
//             <h2>Edit Profile</h2>
//             <p>Manage your public profile information.</p>
//           </div>
//         </div>

//         {/* Profile Image */}

//         <div className="profile-photo-section">
//           <div className="profile-image">
//             <img
//               src={profile.image || "https://i.pravatar.cc/300"}
//               alt="Profile"
//             />

//             <button
//               type="button"
//               className="camera-btn"
//               onClick={handlePhotoClick}
//             >
//               <FaCamera />
//             </button>
//           </div>

//           <div className="profile-photo-info">
//             <h3>Profile Picture</h3>

//             <p>
//               Upload JPG, PNG or WEBP image.
//               <br />
//               Maximum file size 2MB.
//             </p>

//             <button
//               type="button"
//               className="change-photo-btn"
//               onClick={handlePhotoClick}
//             >
//               Change Photo
//             </button>

//             <input
//               type="file"
//               accept="image/*"
//               hidden
//               ref={fileInputRef}
//               onChange={handleImageChange}
//             />
//           </div>
//         </div>

//         {/* Form */}

//         <div className="profile-form">
//           <div className="form-group">
//             <label>First Name</label>

//             <input
//               type="text"
//               name="firstName"
//               value={profile.firstName}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="form-group">
//             <label>Last Name</label>

//             <input
//               type="text"
//               name="lastName"
//               value={profile.lastName}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="form-group full-width">
//             <label>Email</label>

//             <input
//               type="email"
//               name="email"
//               value={profile.email}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="form-group">
//             <label>Phone Number</label>

//             <input
//               type="text"
//               name="phone"
//               value={profile.phone}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="form-group">
//             <label>City</label>

//             <input
//               type="text"
//               name="city"
//               value={profile.city}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="form-group full-width">
//             <label>Headline</label>

//             <input
//               type="text"
//               name="headline"
//               value={profile.headline}
//               onChange={handleChange}
//             />
//           </div>

//           <div className="form-group full-width">
//             <label>Bio</label>

//             <textarea
//               rows="5"
//               name="bio"
//               value={profile.bio}
//               onChange={handleChange}
//             />
//           </div>
//         </div>

//         {/* Buttons */}

//         <div className="profile-buttons">
//           <button type="button" className="cancel-btn" onClick={handleCancel}>
//             <FaTimes />
//             <span>Cancel</span>
//           </button>

//           <button type="button" className="save-btn" onClick={handleSave}>
//             <FaSave />
//             <span>Save Changes</span>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EditProfile;

import React, { useState, useEffect, useRef } from "react";
import "./EditProfile.css";
import { FaCamera, FaTimes, FaSave } from "react-icons/fa";

const EditProfile = ({ profile, setProfile }) => {
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState(profile);

  useEffect(() => {
    setFormData(profile);
  }, [profile]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePhotoClick = () => {
    fileInputRef.current.click();
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      const image = URL.createObjectURL(file);

      setFormData({
        ...formData,
        image,
      });
    }
  };

  const handleCancel = () => {
    setFormData(profile);
  };

  const handleSave = () => {
    setProfile(formData);

    localStorage.setItem("profile", JSON.stringify(formData));

    alert("Profile Updated Successfully");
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
            <img src={formData.image} alt="Profile" />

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
              Maximum file size 2 MB.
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
          <div className="form-group">
            <label>First Name</label>

            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Last Name</label>

            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group full-width">
            <label>Email</label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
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
            <label>Headline</label>

            <input
              type="text"
              name="headline"
              value={formData.headline}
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

        {/* Buttons */}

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
