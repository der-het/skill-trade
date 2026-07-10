import React, { useState } from "react";
import "./Security.css";
import {
  FaLock,
  FaShieldAlt,
  FaKey,
  FaCheckCircle,
} from "react-icons/fa";

const Security = () => {
  const [password, setPassword] = useState({
    current: "",
    newPass: "",
    confirm: "",
  });

  const [twoFA, setTwoFA] = useState(false);

  return (
    <div className="security-page">

      <div className="security-card">

        <div className="security-header">
          <h2>
            <FaLock /> Security Settings
          </h2>

          <p>
            Protect your account with a strong password and
            two-factor authentication.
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
                placeholder="Current Password"
                value={password.current}
                onChange={(e) =>
                  setPassword({
                    ...password,
                    current: e.target.value,
                  })
                }
              />
            </div>

            <div className="form-group">
              <label>New Password</label>

              <input
                type="password"
                placeholder="New Password"
                value={password.newPass}
                onChange={(e) =>
                  setPassword({
                    ...password,
                    newPass: e.target.value,
                  })
                }
              />
            </div>

            <div className="form-group full">
              <label>Confirm Password</label>

              <input
                type="password"
                placeholder="Confirm Password"
                value={password.confirm}
                onChange={(e) =>
                  setPassword({
                    ...password,
                    confirm: e.target.value,
                  })
                }
              />
            </div>

          </div>

          <button className="save-security">
            <FaCheckCircle />
            Update Password
          </button>

        </div>

       

      </div>

    </div>
  );
};

export default Security;