import "./About.css";
import Navbar from "../Layout/Navbar.jsx";
import {
  FaUsers,
  FaLaptopCode,
  FaServer,
  FaClipboardCheck,
  FaGithub,
} from "react-icons/fa";

export default function About() {
  return (
    <>
      <Navbar />
      <div className="about-page">
        <div className="about-container">
          <h1>About SkillThread</h1>

          <p className="about-intro">
            <strong>SkillThread</strong> is a Skill Exchange Platform developed
            as a college minor project. The platform allows users to connect
            with others, share their skills, learn new skills, send exchange
            requests, and build a collaborative learning community.
          </p>

          {/* Project Details */}
          <div className="about-card">
            <h2>Project Information</h2>

            <p>
              <strong>Project Name:</strong> SkillThread
            </p>

            <p>
              <strong>Project Type:</strong> College Minor Project
            </p>

            <p>
              <strong>Technology Stack:</strong> MERN Stack
            </p>

            <p>
              <strong>Frontend:</strong> React.js
            </p>

            <p>
              <strong>Backend:</strong> Node.js & Express.js
            </p>

            <p>
              <strong>Database:</strong> MongoDB
            </p>
          </div>

          {/* Features */}
          <div className="about-card">
            <h2>Key Features</h2>

            <ul>
              <li>User Registration & Login</li>
              <li>Profile Management</li>
              <li>Skill Onboarding</li>
              <li>Browse Users</li>
              <li>Search Users</li>
              <li>Skill Exchange Requests</li>
              <li>Favorite Users</li>
              <li>Dashboard</li>
              <li>Admin Panel</li>
              <li>Account Settings</li>
              <li>Delete Account</li>
            </ul>
          </div>

          {/* Team */}
          <div className="about-card">
            <h2>
              <FaUsers /> Project Team
            </h2>

            <div className="team-grid">
              <div className="team-member">
                <img src="../../private/mili.png" alt="Mili photo" />

                <h3>Balar Mili</h3>

                <p>Frontend Development</p>

                <span>
                  Responsible for UI design, React components, styling and user
                  interface implementation.
                </span>
              </div>

              <div className="team-member">
                <img src="../../private/het.png" alt="het photo" />

                <h3>Der Het</h3>

                <p>Backend Development & Integration</p>

                <span>
                  Developed REST APIs, MongoDB database, authentication,
                  business logic and connected frontend with backend services.
                </span>
              </div>

              <div className="team-member">
                <img src="../../private/priya.png" alt="priya photo" />

                <h3>Akabari Priya</h3>

                <p>Testing & Documentation</p>

                <span>
                  Performed testing, debugging, prepared project documentation
                  and final project report.
                </span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="about-footer">
            <FaGithub />

            <p>Developed as a College Minor Project using the MERN Stack.</p>

            <small>© 2026 SkillThread Team. All Rights Reserved.</small>
          </div>
        </div>
      </div>
    </>
  );
}
