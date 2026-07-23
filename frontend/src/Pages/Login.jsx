import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { loginUser } from "../API/auth.api";
import "./Login.css";

import {
  FaGoogle,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

export default function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      toast.warning("Please enter email and password.", {
        className: "warning-toast",
        icon: "⚠️",
      });

      return;
    }

    try {
      setLoading(true);

      const response = await loginUser(formData);

      localStorage.setItem("token", response.data.token);

      localStorage.setItem("user", JSON.stringify(response.data.user));

      toast.success(`Welcome back, ${response.data.user.fullName}! 👋`, {
        className: "success-toast",
        icon: "🎉",
      });

      setTimeout(() => {
        if (response.data.user.role === "admin") {
          navigate("/admin/dashboard");
        } else {
          navigate("/desh");
        }
      }, 1200);
    } catch (error) {
      console.error(error);

      toast.error(error.response?.data?.message || "Login failed!", {
        className: "error-toast",
        icon: "❌",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        {/* LEFT */}

        <div className="login-left">
          <div className="image-card">
            <img src="login.png" alt="" className="illustration" />
          </div>

          <h2>Master New Frontiers</h2>

          <p>
            Connect with experts worldwide and trade skills in our
            high-performance creative ecosystem.
          </p>
        </div>

        {/* RIGHT */}

        <div className="login-right">
          <div className="brand">
            <img src="logo.png" alt="" />

            <h1>SkillThread</h1>
          </div>

          <p className="welcome">Welcome back! Please enter your details.</p>

          <button className="google-btn">
            <FaGoogle />
            Log in with Google
          </button>

          <div className="divider">
            <span></span>
            <p>OR</p>

            <span></span>
          </div>

          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label>Email Address</label>

              <div className="input-box">
                <FaEnvelope />

                <input
                  type="email"
                  name="email"
                  placeholder="alex.rivers@skillthread.com"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label>Password</label>

              <div className="input-box">
                <FaLock />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="eye"
                  onClick={() => setShowPassword(!showPassword)}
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
            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <p className="signup">
            Don't have an account?
            <span>
              {" "}
              <Link to="/register">Create your profile</Link>
            </span>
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
