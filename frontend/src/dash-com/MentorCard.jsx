import "./MentorCard.css";
import { FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const MentorCard = ({
  image,
  name,
  experience,
  city,
  teachSkills = [],
  onTeach,
}) => {
  return (
    <div className="mentor-card1">
      <div className="mentor-image1">
        <img src={image} alt={name} />
      </div>

      <h3>{name}</h3>

      {experience && <p className="mentor-role">{experience} level</p>}

      {city && (
        <p className="mentor-location">
          <FaMapMarkerAlt /> {city}
        </p>
      )}

      <div className="mentor-skills">
        {teachSkills.slice(0, 3).map((skill, index) => (
          <span key={index} className="skill-tag">
            {skill}
          </span>
        ))}
      </div>

      <button className="mentor-btn1" onClick={onTeach}>
        <FaEnvelope />
        Teach with Me
      </button>
    </div>
  );
};

export default MentorCard;
