import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Login.css";

import {
  FaGoogle,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";




export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="login-page">

      <div className="login-card">

        {/* LEFT */}

        <div className="login-left">

          <div className="image-card">

            <img
              src="login.png"
              alt=""
              className="illustration"
            />

          </div>

          <h2>Master New Frontiers</h2>

          <p>
            Connect with experts worldwide and trade skills in
            our high-performance creative ecosystem.
          </p>

        </div>

        {/* RIGHT */}

        <div className="login-right">

          <div className="brand">

            <img src="logo.png" alt="" />

            <h1>SkillThread</h1>

          </div>

          <p className="welcome">
            Welcome back! Please enter your details.
          </p>

          <button className="google-btn">
            <FaGoogle />
            Log in with Google
          </button>

          <div className="divider">

            <span></span>

            <p>OR</p>

            <span></span>

          </div>

          <div className="input-group">

            <label>Email Address</label>

            <div className="input-box">

              <FaEnvelope />

              <input
                type="email"
                placeholder="alex.rivers@skillthread.com"
              />

            </div>

          </div>

          <div className="input-group">

            <label>Password</label>

            <div className="input-box">

              <FaLock />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
              />

              <button
                type="button"
                className="eye"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>

            </div>

          </div>

          <div className="options">

            <label>

              <input type="checkbox" />

              Remember for 30 days

            </label>

            <a href="/">Forgot password?</a>

          </div>

          <Link to="/ADesh">
          <button className="login-btn">Sign In</button>
        </Link>

          <p className="signup">

            Don't have an account?
            
            <span> <a href="/register">Create your profile</a></span>

          </p>

          <div className="footer-links">

            <a href="/">Privacy</a>

            <a href="/">Terms</a>

            <a href="/">Help</a>

          </div>

        </div>

      </div>

    </div>
  );
}