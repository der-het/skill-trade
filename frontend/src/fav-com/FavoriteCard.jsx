import "./FavoriteCard.css";
import defaultProfile from "../../public/user-account.svg";
import { removeFavoriteUser } from "../API/favorite.api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const FavoriteCard = ({ user }) => {
  const navigate = useNavigate();

  const handleRemove = async () => {
    try {
      await removeFavoriteUser(user._id);

      toast.success("Removed from favorites ❤️");

      window.location.reload();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to remove favorite.",
      );
    }
  };

  return (
    <div className="favorite-card">
      <img
        className="favorite-image"
        src={
          user.profileImage
            ? `http://localhost:5000/${user.profileImage.replace(/\\/g, "/")}`
            : defaultProfile
        }
        alt={user.fullName}
      />

      <div className="favorite-content">
        <h2>{user.fullName}</h2>

        <p className="favorite-city">📍 {user.city || "Unknown City"}</p>

        <span className="favorite-level">{user.experienceLevel}</span>

        <div className="favorite-skills">
          {user.teachSkills?.map((skill, index) => (
            <span key={index}>{skill}</span>
          ))}
        </div>

        <div className="favorite-buttons">
          <button
            className="view-btn"
            onClick={() => navigate(`/profile/${user._id}`)}
          >
            View Profile
          </button>

          <button className="remove-btn" onClick={handleRemove}>
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default FavoriteCard;
