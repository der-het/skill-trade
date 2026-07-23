import React from "react";
import "./UserFilters.css";
import { FaSearch, FaFilter } from "react-icons/fa";

export default function UserFilters({
  search,
  setSearch,
  role,
  setRole,
  experienceLevel,
  setExperienceLevel,
  onboardingCompleted,
  setOnboardingCompleted,
  city,
  setCity,
  filterUsers,
  resetUsers,
}) {
  console.log("Filtering with:", {
    search,
    role,
    experienceLevel,
    onboardingCompleted,
    city,
  });
  const handleFilter = () => {
    console.log("Filter button clicked");

    console.log({
      search,
      city,
      role,
      experienceLevel,
      onboardingCompleted,
    });

    const hasFilter =
      search || role || experienceLevel || onboardingCompleted || city;

    if (hasFilter) {
      console.log("Calling filterUsers...");
      filterUsers();
    } else {
      resetUsers();
    }
  };
  // console.log(response.data);
  return (
    <div className="user-filters">
      <div className="filter-left">
        {/* City */}
        {/* Experience */}
        <select
          value={experienceLevel}
          onChange={(e) => setExperienceLevel(e.target.value)}
        >
          <option value="">Experience</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>

        {/* Onboarding */}
        <select
          value={onboardingCompleted}
          onChange={(e) => setOnboardingCompleted(e.target.value)}
        >
          <option value="">Onboarding</option>
          <option value="true">Completed</option>
          <option value="false">Pending</option>
        </select>
      </div>

      <div className="filter-right">
        <div className="search-box">
          <FaSearch className="search-icon" />

          <input
            type="text"
            placeholder="Search by name, email or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleFilter();
              }
            }}
          />
        </div>

        <button className="filter-btn" onClick={handleFilter}>
          <FaFilter />
        </button>
      </div>
    </div>
  );
}
