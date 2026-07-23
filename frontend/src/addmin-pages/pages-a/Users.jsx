import React, { useEffect, useState } from "react";
import "./Users.css";

import ASidebar from "../components/ASidebar";
import ATopbar from "../components/ATopbar";

import UserStats from "../user-com/UserStats";
import UserFilters from "../user-com/UserFilters";
import UsersTable from "../user-com/UsersTable";
import Pagination from "../user-com/Pagination";

import { getAllUsers, getUsersByCategory } from "../../API/admin.api";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("");
  const [onboardingCompleted, setOnboardingCompleted] = useState("");
  const [city, setCity] = useState("");

  const usersPerPage = 5;

  useEffect(() => {
    const timer = setTimeout(() => {
      const hasFilter =
        search || role || experienceLevel || onboardingCompleted || city;

      if (hasFilter) {
        filterUsers();
      } else {
        fetchUsers();
      }
    }, 400); // Wait 400ms after user stops typing

    return () => clearTimeout(timer);
  }, [search, role, experienceLevel, onboardingCompleted, city]);

  const fetchUsers = async () => {
    try {
      const response = await getAllUsers();

      // If admin.api.js returns axios response
      setUsers(response.data.data);

      // If later you change admin.api.js to return response.data.data,
      // replace the above line with:
      // setUsers(response);
    } catch (error) {
      console.error("Get Users Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const filterUsers = async () => {
    try {
      const response = await getUsersByCategory({
        search,
        role,
        experienceLevel,
        onboardingCompleted,
        city,
      });

      console.log(response.data);

      setUsers(response.data.data);
      setCurrentPage(1);
    } catch (err) {
      console.error(err);
    }
  };
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;

  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);

  if (loading) {
    return <h2 style={{ padding: "30px" }}>Loading Users...</h2>;
  }

  return (
    <>
      <div className="users-layout">
        <ASidebar />

        <div className="users-main">
          <div className="users-container">
            <UserStats />

            <UserFilters
              search={search}
              setSearch={setSearch}
              role={role}
              setRole={setRole}
              experienceLevel={experienceLevel}
              setExperienceLevel={setExperienceLevel}
              onboardingCompleted={onboardingCompleted}
              setOnboardingCompleted={setOnboardingCompleted}
              city={city}
              setCity={setCity}
              filterUsers={filterUsers}
              resetUsers={fetchUsers}
            />

            <UsersTable users={currentUsers} refreshUsers={fetchUsers} />

            <Pagination
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              totalUsers={users.length}
              usersPerPage={usersPerPage}
            />
          </div>
        </div>
      </div>
    </>
  );
}
