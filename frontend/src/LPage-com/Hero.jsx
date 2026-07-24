import React from "react";
import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      {/* Background Image */}
      <div className="hero-bg">
        <img src="background.png" alt="Background" />
      </div>

      <div className="hero-content">
        <span className="badge">🚀 Skill Exchange Platform</span>

        <h1>
          Exchange Skills,
          <span> Not Money.</span>
        </h1>

        <p>
          Find people who can teach what you want to learn while sharing what
          you already know. Join a global community growing through
          collaborative knowledge sharing.
        </p>

        <div className="hero-buttons">
          <Link to="/Register">
            <button className="primary-btn">Register</button>
          </Link>
          
          <Link to="/Register">
            <button className="secondary-btn">Browse Skills</button>{" "}
          </Link>
        </div>

        <div className="hero-stats">
          <div>
            <h2>20K+</h2>
            <p>Members</p>
          </div>

          <div>
            <h2>500+</h2>
            <p>Skills</p>
          </div>

          <div>
            <h2>10K+</h2>
            <p>Matches</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
