import { useState } from "react";
import { updateLearnSkills } from "../API/profile.api";
import { useNavigate } from "react-router-dom";
import ProgressHeader from "./ProgressHeader";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCheck,
  FaLightbulb,
} from "react-icons/fa";

import "./LearnSkill.css";

export default function LearnSkill() {
  const navigate = useNavigate();

  const [input, setInput] = useState("");
  const [skills, setSkills] = useState(["Photography", "english"]);

  const suggestions = [
    "photography",
    "japanese",
    "korean",
    "hindi",
    "chinese",
    "exprees.js",
  ];
  const addSkill = (e) => {
    if (e.key === "Enter" && input.trim()) {
      e.preventDefault();

      if (!skills.includes(input.trim())) {
        setSkills([...skills, input.trim()]);
      }

      setInput("");
    }
  };

  const removeSkill = (skill) => {
    setSkills(skills.filter((s) => s !== skill));
  };

  const handleNext = async () => {
    try {
      await updateLearnSkills(skills);

      console.log("Learn skills updated successfully");

      navigate("/exp");
    } catch (error) {
      console.error(error);

      alert(error.response?.data?.message || "Failed to update learn skills");
    }
  };

  return (
    <div className="learn-page">
      <h1 className="logo">SkillThread</h1>

      <p className="subtitle">Let's craft your unique journey</p>

      {/* Progress */}

      <ProgressHeader step={3} title="WHAT YOU'RE SEEKING" />

      <div className="card">
        <div className="icon-circle">
          <FaLightbulb />
        </div>

        <h2>Skills I Want To Learn</h2>

        <p className="card-text">What are you curious about today?</p>

        <input
          type="text"
          placeholder="Add skills you're eager to master..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={addSkill}
        />

        <div className="tags">
          {skills.map((skill) => (
            <span
              className="tag"
              key={skill}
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
