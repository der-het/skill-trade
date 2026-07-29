import { useState } from "react";
import { updateTeachSkills } from "../API/profile.api";
import { useNavigate } from "react-router-dom";
import ProgressHeader from "./ProgressHeader";
import { FaArrowLeft, FaArrowRight, FaCube } from "react-icons/fa";
import "./TeachSkill.css";

export default function TeachSkill() {
  const navigate = useNavigate();

  const [input, setInput] = useState("");
  const [skills, setSkills] = useState(["UI Design", "React"]);

  const suggestions = ["Coding", "Cooking", "Piano"];

  const addSkill = (e) => {
    if (e.key === "Enter" && input.trim()) {
      e.preventDefault();

      const newSkills = input
        .split(",")
        .map((skill) => skill.trim())
        .filter((skill) => skill !== "");

      const updatedSkills = [...skills];

      newSkills.forEach((skill) => {
        if (!updatedSkills.includes(skill)) {
          updatedSkills.push(skill);
        }
      });

      setSkills(updatedSkills);
      setInput("");
    }
  };

  const removeSkill = (skill) => {
    setSkills(skills.filter((s) => s !== skill));
  };
  const handleNext = async () => {
    try {
      await updateTeachSkills(skills);

      console.log("Teach skills updated successfully");

      navigate("/learn");
    } catch (error) {
      console.error(error);

      alert(error.response?.data?.message || "Failed to update teach skills");
    }
  };

  return (
    <div className="teach-page">
      {/* Logo */}

      <h1 className="logo">SkillThread</h1>
      <p className="subtitle">Let's craft your unique journey</p>

      {/* Progress */}

      <ProgressHeader step={2} title="WHAT YOU CAN SHARE" />

      {/* Card */}

      <div className="card">
        <div className="icon-circle">
          <FaCube />
        </div>

        <h2>Skills I Can Teach</h2>

        <p className="card-text">
          Add Skill Name Press Enter and do as many you like{" "}
        </p>

        <input
          type="text"
          placeholder="Type a skill and press Enter..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={addSkill}
        />

        <div className="tags">
          {skills.map((skill) => (
            <span
              key={skill}
              className="tag"
              onClick={() => removeSkill(skill)}
            >
              {skill} ✕
            </span>
          ))}
        </div>

        <div className="suggested">
          <p>Suggested skills:</p>

          <div className="suggestions">
            {suggestions.map((item) => (
              <span
                key={item}
                className="suggestion"
                onClick={() => {
                  if (!skills.includes(item)) setSkills([...skills, item]);
                }}
              >
                + {item}
              </span>
            ))}
          </div>
        </div>

        <div className="buttons">
          <button className="back-btn" onClick={() => navigate(-1)}>
            <FaArrowLeft />
            Back
          </button>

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
