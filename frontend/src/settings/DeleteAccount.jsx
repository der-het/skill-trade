import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { deleteAccount } from "../API/profile.api";
import "./DeleteAccount.css";
import { FaExclamationTriangle, FaTrashAlt } from "react-icons/fa";

const DeleteAccount = () => {
  const navigate = useNavigate();
  const [confirmText, setConfirmText] = useState("");

  const handleDelete = async () => {
    if (confirmText !== "DELETE") {
      toast.error('Please type "DELETE" to continue');
      return;
    }

    const confirmDelete = window.confirm(
      "Are you sure you want to permanently delete your account?",
    );

    if (!confirmDelete) return;

    try {
      await deleteAccount();

      localStorage.removeItem("token");
      localStorage.removeItem("user");

      toast.success("Account deleted successfully");

      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete account");
    }
  };

  return (
    <div className="delete-account">
      <div className="delete-card">
        <div className="delete-header">
          <FaExclamationTriangle className="warning-icon" />

          <div>
            <h2>Delete Account</h2>

            <p>This action is permanent and cannot be undone.</p>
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

        <button className="delete-btn" onClick={handleDelete}>
          <FaTrashAlt />
          Delete My Account
        </button>
      </div>
    </div>
  );
};

export default DeleteAccount;
