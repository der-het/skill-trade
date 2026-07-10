import React, { useState } from "react";
import "./Users.css";

import ASidebar from "../components/ASidebar";
import ATopbar from "../components/ATopbar";

import UserStats from "../user-com/UserStats";
import UserFilters from "../user-com/UserFilters";
import UsersTable from "../user-com/UsersTable";
import Pagination from "../user-com/Pagination";

import usersData from "../user-com/usersData";

export default function Users() {
  const [currentPage, setCurrentPage] = useState(1);

  // Number of users per page
  const usersPerPage = 5;

  // Pagination logic
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;

  const currentUsers = usersData.slice(
    indexOfFirstUser,
    indexOfLastUser
  );

  return (
    <div className="users-layout">
      {/* Sidebar */}
      <ASidebar />

      {/* Main Content */}
      <div className="users-main">
        <ATopbar />

        <div className="users-container">
          {/* Header */}
          <div className="users-header">
            <div>
              <h1>User Management</h1>

              <p>
                Oversee and manage all SkillThread community members.
              </p>
            </div>

            <div className="users-header-buttons">
              <button className="btn-outline">
                <span className="material-symbols-outlined">
                  download
                </span>
                Export
              </button>

              <button className="btn-primary">
                <span className="material-symbols-outlined">
                  person_add
                </span>
                Add User
              </button>
            </div>
          </div>

          {/* Stats */}
          <UserStats />

          {/* Filters */}
          <UserFilters />

          {/* Users Table */}
          <UsersTable users={currentUsers} />

          {/* Pagination */}
          <Pagination
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            totalUsers={usersData.length}
            usersPerPage={usersPerPage}
          />
        </div>
      </div>
    </div>
  );
}