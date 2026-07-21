import React, { useState } from "react";
import "./Security.css";
import { toast } from "react-toastify";
import { changePassword } from "../API/profile.api"; // Adjust path if needed

import { FaLock, FaKey, FaCheckCircle } from "react-icons/fa";
("react-icons/fa");

const Security = () => {
  const [loading, setLoading] = useState(false);

  const [password, setPassword] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [twoFA, setTwoFA] = useState(false);
  const handleChange = (e) => {
    setPassword({
      ...password,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdatePassword = async () => {
    const { currentPassword, newPassword, confirmPassword } = password;

    if (!currentPassword || !newPassword || !confirmPassword) {
      return toast.warning("Please fill all fields.", {
        className: "warning-toast",
        icon: "⚠️",
      });
    }

    if (newPassword !== confirmPassword) {
      return toast.error("Passwords do not match.", {
        className: "error-toast",
        icon: "❌",
      });
    }

    try {
      setLoading(true);

      const response = await changePassword({
        currentPassword,
        newPassword,
      });

      toast.success(response.data.message, {
        className: "success-toast",
        icon: "🎉",
      });

      setPassword({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to change password.",
        {
          className: "error-toast",
          icon: "❌",
        },
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="security-page">
      <div className="security-card">
        <div className="security-header">
          <h2>
            <FaLock /> Security Settings
          </h2>

          <p>
            Protect your account with a strong password and two-factor
            authentication.
          </p>
        </div>

        <div className="security-section">
          <h3>
            <FaKey /> Change Password
          </h3>

          <div className="security-form">
            <div className="form-group">
              <label>Current Password</label>

              <input
                type="password"
                name="currentPassword"
                placeholder="Current Password"
                value={password.currentPassword}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>New Password</label>

              <input
                type="password"
                name="newPassword"
                placeholder="New Password"
                value={password.newPassword}
                onChange={handleChange}
              />
            </div>

            <div className="form-group full">
              <label>Confirm Password</label>

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={password.confirmPassword}
                onChange={handleChange}
              />
            </div>
          </div>

          <button
            className="save-security"
            onClick={handleUpdatePassword}
            disabled={loading}
          >
            <FaCheckCircle />
            {loading ? "Updating..." : "Update Password"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Security;
