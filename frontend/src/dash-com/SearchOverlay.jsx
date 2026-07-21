// import React from "react";
import "./SearchOverlay.css";
import { useNavigate } from "react-router-dom";
import defaultProfile from "../../public/user-account.svg";

const SearchOverlay = ({ isOpen, users, onClose, onSearch, searchValue }) => {
  const navigate = useNavigate();
  if (!isOpen) return null;

  return (
    <div className="search-overlay" onClick={onClose}>
      <div className="search-modal" onClick={(e) => e.stopPropagation()}>
        <div className="search-header">
          <input
            type="text"
            placeholder="Search users..."
            value={searchValue}
            onChange={(e) => onSearch(e.target.value)}
            autoFocus
          />

          <button onClick={onClose}>✕</button>
        </div>

        <div className="search-results">
          {users.length === 0 ? (
            <p className="no-result">No users found.</p>
          ) : (
            users.map((user) => (
              <div key={user._id} className="search-card">
                <img
                  src={
                    user.profileImage
                      ? `http://localhost:5000/${user.profileImage.replace(/\\/g, "/")}`
                      : defaultProfile
                  }
                  alt={user.fullName}
                />

                <div className="search-info">
                  <h3>{user.fullName}</h3>

                  <p>{user.city}</p>

                  <span>{user.experienceLevel}</span>
                </div>

                <button
                  onClick={() => {
                    onClose();
                    navigate(`/profile/${user._id}`);
                  }}
                >
                  View Profile
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchOverlay;
