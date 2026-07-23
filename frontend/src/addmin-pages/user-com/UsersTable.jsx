import React from "react";
import "./UsersTable.css";

import { FaEye, FaEdit, FaTrash, FaEllipsisV } from "react-icons/fa";

import { toast } from "react-toastify";
import { deleteUser } from "../../API/admin.api";

export default function UsersTable({ users, refreshUsers }) {
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?",
    );

    if (!confirmDelete) return;

    try {
      const response = await deleteUser(id);

      toast.success(response.data.message);

      refreshUsers();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete user.");
    }
  };

  return (
    <div className="table-card1">
      <table className="users-table1">
        <thead>
          <tr>
            <th>
              <input type="checkbox" />
            </th>

            <th>User</th>

            <th>Email</th>

            <th>City</th>

            <th>Experience</th>

            <th>Role</th>

            <th>Onboarding</th>

            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.length > 0 ? (
            users.map((user) => (
              <tr key={user._id}>
                <td>
                  <input type="checkbox" />
                </td>

                <td>
                  <div className="profile1">
                    <img
                      src={
                        user.profileImage
                          ? `http://localhost:5000/${user.profileImage.replace(
                              /\\/g,
                              "/",
                            )}`
                          : "/user-account.svg"
                      }
                      alt={user.fullName}
                    />

                    <div>
                      <h4>{user.fullName}</h4>

                      <small>{user._id}</small>
                    </div>
                  </div>
                </td>

                <td>
                  <p>{user.email}</p>

                  <small>{user.phone}</small>
                </td>

                <td>{user.city || "-"}</td>

                <td>{user.experienceLevel}</td>

                <td>{user.role}</td>

                <td>
                  <span
                    className={
                      user.onboardingCompleted
                        ? "status active"
                        : "status pending"
                    }
                  >
                    {user.onboardingCompleted ? "Completed" : "Pending"}
                  </span>
                </td>

                <td>
                  <div className="actions1">
                    <button
                      className="delete1"
                      title="Delete"
                      onClick={() => handleDelete(user._id)}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="8"
                style={{
                  textAlign: "center",
                  padding: "30px",
                }}
              >
                No users found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
