import "./RequestCard.css";

import {
  FaStar,
  FaMapMarkerAlt,
  FaCheck,
  FaTimes,
  FaClock,
} from "react-icons/fa";

const RequestCard = ({
  request,
  requestType,
  onAccept,
  onReject,
  onWhatsapp,
  onCancel,
  onComplete,
}) => {
  const user =
    requestType === "received" ? request.sender || {} : request.receiver || {};

  const profileImage = user.profileImage
    ? `http://localhost:5000/${user.profileImage.replace(/\\/g, "/")}`
    : "/user-account.svg";

  return (
    <div className="request-card">
      {/* Badge */}

      <div
        className={`request-badge ${
          request.status === "Pending"
            ? "pending"
            : request.status === "Accepted"
              ? "accepted"
              : "rejected"
        }`}
      >
        <FaClock />
        {request.status}
      </div>

      {/* Profile */}

      <div className="request-profile">
        <img src={profileImage} alt={user.fullName || "User"} />

        <div className="request-info">
          <h3>{user.fullName || "Unknown User"}</h3>

          <span className="request-location">
            <FaMapMarkerAlt />
            {user.city || "Unknown City"}
          </span>

          <div className="request-rating">
            <FaStar className="star" />
            <span>{user.experienceLevel || "Beginner"}</span>
          </div>
        </div>
      </div>

      {/* Skills */}

      <div className="request-skills">
        <div className="teach-box">
          <h5>Teaching</h5>

          <div className="skill-list">
            <span>{request.teachSkill}</span>
          </div>
        </div>

        <div className="learn-box">
          <h5>Learning</h5>

          <div className="skill-list">
            <span>{request.learnSkill}</span>
          </div>
        </div>
      </div>

      {/* Message */}

      <div className="request-message">
        <h4>Message</h4>

        <p>{request.message || "No message provided."}</p>
      </div>

      {/* Buttons */}

      {request.status === "Pending" && (
        <div className="request-actions">
          {requestType === "received" ? (
            <>
              <button
                className="accept-btn"
                onClick={() => onAccept(request._id)}
              >
                <FaCheck />
                Accept
              </button>

              <button
                className="reject-btn"
                onClick={() => onReject(request._id)}
              >
                <FaTimes />
                Reject
              </button>
            </>
          ) : (
            <button
              className="cancel-btn1"
              onClick={() => onCancel(request._id)}
            >
              ❌ Cancel Request
            </button>
          )}
        </div>
      )}

      {request.status === "Accepted" && (
        <div className="request-actions">
          <button
            className="whatsapp-btn"
            onClick={() => onWhatsapp(request._id)}
          >
            💬 Start Skill Exchange
          </button>

          <button
            className="complete-btn"
            onClick={() => onComplete(request._id)}
          >
            ✔ Mark Completed
          </button>
        </div>
      )}

      {request.status === "Completed" && (
        <div className="request-status accepted-status">
          <FaCheck />
          Skill Exchange Completed
        </div>
      )}
    </div>
  );
};

export default RequestCard;
