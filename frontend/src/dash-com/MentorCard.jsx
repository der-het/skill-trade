import React from "react";
import "./MentorCard.css";
import { FaStar, FaEnvelope } from "react-icons/fa";

const MentorCard = ({
  image,
  name,
  role,
  students,
  rating,
}) => {
  return (
    <div className="mentor-card1">

      <div className="mentor-image1">
        <img src={image} alt={name} />
      </div>

      <h3>{name}</h3>

      <p className="mentor-role">{role}</p>

      <div className="mentor-stats">

        <div className="mentor-rating">
          <FaStar />
          <span>{rating}</span>
        </div>

        <div className="mentor-students">
          {students} Students
        </div>

      </div>

      <button className="mentor-btn1">
        <FaEnvelope />
        Message
      </button>

    </div>
  );
};

export default MentorCard;