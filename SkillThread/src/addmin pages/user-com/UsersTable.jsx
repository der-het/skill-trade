import React from "react";
import "./UsersTable.css";

import {
  FaEye,
  FaEdit,
  FaTrash,
  FaEllipsisV,
} from "react-icons/fa";

export default function UsersTable({ users }) {
  const getStatusClass = (status) => {
    switch (status) {
      case "Active":
        return "status active";
      case "Pending":
        return "status pending";
      case "Suspended":
        return "status suspended";
      default:
        return "status";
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

            <th>Profile</th>

            <th>Email</th>

            <th>Skills</th>

            <th>Experience</th>

            <th>Status</th>

            <th>Join Date</th>

            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.length > 0 ? (
            users.map((user) => (
              <tr key={user.id}>
                <td>
                  <input type="checkbox" />
                </td>

                <td>
                  <div className="profile1">
                    <img src={user.image} alt={user.name} />

                    <div>
                      <h4>{user.name}</h4>
                      <small>{user.id}</small>
                    </div>
                  </div>
                </td>

                <td>
                  <p>{user.email}</p>
                  <small>{user.city}</small>
                </td>

                <td>
                  <div className="skills1">
                    {user.skills.map((skill, index) => (
                      <span key={index}>{skill}</span>
                    ))}
                  </div>
                </td>

                <td>{user.experience}</td>

                <td>
                  <span className={getStatusClass(user.status)}>
                    {user.status}
                  </span>
                </td>

                <td>{user.joinDate}</td>

                <td>
                  <div className="actions1">
                    <button title="View">
                      <FaEye />
                    </button>

                    <button title="Edit1">
                      <FaEdit />
                    </button>

                    <button className="delete1" title="Delete">
                      <FaTrash />
                    </button>

                    <button title="More1">
                      <FaEllipsisV />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" style={{ textAlign: "center", padding: "30px" }}>
                No users found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

