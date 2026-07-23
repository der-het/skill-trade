import { useState } from "react";
import { toast } from "react-toastify";
import { addTeachSkill } from "../API/profile.api";
import "./ShareSkillModal.css";

export default function ShareSkillModal({ open, onClose, onSuccess }) {
  const [skill, setSkill] = useState("");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!skill.trim()) {
      toast.error("Please enter a skill.");
      return;
    }

    try {
      setLoading(true);

      await addTeachSkill(skill);

      toast.success("Skill added successfully!");

      setSkill("");

      if (onSuccess) {
        onSuccess();
      }

      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="share-modal-overlay">
      <div className="share-modal">
        <h2>Share a New Skill</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter skill name"
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
          />

          <div className="share-modal-buttons">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>

            <button type="submit" disabled={loading}>
              {loading ? "Adding..." : "Add Skill"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
