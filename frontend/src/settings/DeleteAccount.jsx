import React, { useState } from "react";
import "./DeleteAccount.css";
import { FaExclamationTriangle, FaTrashAlt } from "react-icons/fa";

const DeleteAccount = () => {
  const [confirmText, setConfirmText] = useState("");

  const handleDelete = () => {
    if (confirmText === "DELETE") {
      alert("Your account has been deleted.");
    } else {
      alert("Please type DELETE to confirm.");
    }
  };

  return (
    <div className="delete-account">

      <div className="delete-card">

        <div className="delete-header">

          <FaExclamationTriangle className="warning-icon" />

          <div>
            <h2>Delete Account</h2>

            <p>
              This action is permanent and cannot be undone.
            </p>
          </div>

        </div>

        <div className="warning-box">

          <h3>Before deleting your account</h3>

          <ul>
            <li>Your profile will be permanently removed.</li>
            <li>Your skills and requests will be deleted.</li>
            <li>Your chat history cannot be recovered.</li>
            <li>Favorites and notifications will be lost.</li>
          </ul>

        </div>

        <div className="confirm-box">

          <label>
            Type <strong>DELETE</strong> to confirm
          </label>

          <input
            type="text"
            placeholder="DELETE"
            value={confirmText}
            onChange={(e) => setConfirmText(e.target.value)}
          />

        </div>

        <button
          className="delete-btn"
          onClick={handleDelete}
        >
          <FaTrashAlt />
          Delete My Account
        </button>

      </div>

    </div>
  );
};

export default DeleteAccount;