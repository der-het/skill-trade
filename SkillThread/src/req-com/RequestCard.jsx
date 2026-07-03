import React from "react";
import "./RequestCard.css";

import {
  FaStar,
  FaMapMarkerAlt,
  FaCheck,
  FaTimes,
  FaClock,
} from "react-icons/fa";

const RequestCard = ({ request, onAccept, onReject }) => {
  return (
    <div className="request-card">
      {/* Badge */}

      <div
        className={`request-badge ${
          request.status === "pending"
            ? "pending"
            : request.status === "accepted"
            ? "accepted"
            : "rejected"
        }`}
      >
        <FaClock />
        {request.time}
      </div>

      {/* Profile */}

      <div className="request-profile">
        <img src={request.image} alt={request.name} />

        <div className="request-info">
          <h3>{request.name}</h3>

          <span className="request-location">
            <FaMapMarkerAlt /> {request.city}
          </span>

          <div className="request-rating">
            <FaStar className="star" />
            {request.rating}

            <span>{request.level}</span>
          </div>
        </div>
      </div>

      {/* Skills */}

      <div className="request-skills">
        <div className="teach-box">
          <h5>Teaching</h5>

          <div className="skill-list">
            {request.teaching.map((skill, index) => (
              <span key={index}>{skill}</span>
            ))}
          </div>
        </div>

        <div className="learn-box">
          <h5>Learning</h5>

          <div className="skill-list">
            {request.learning.map((skill, index) => (
              <span key={index}>{skill}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Message */}

      <div className="request-message">
        <h4>Message</h4>

        <p>"{request.message}"</p>
      </div>

      {/* Buttons */}

      {request.status === "pending" && (
        <div className="request-actions">
          <button
            className="accept-btn"
            onClick={() => onAccept(request.id)}
          >
            <FaCheck />
            Accept
          </button>

          <button
            className="reject-btn"
            onClick={() => onReject(request.id)}
          >
            <FaTimes />
            Reject
          </button>
        </div>
      )}

      {request.status === "accepted" && (
        <div className="request-status accepted-status">
          <FaCheck />
          Request Accepted
        </div>
      )}

      {request.status === "rejected" && (
        <div className="request-status rejected-status">
          <FaTimes />
          Request Rejected
        </div>
      )}
    </div>
  );
};

export default RequestCard;