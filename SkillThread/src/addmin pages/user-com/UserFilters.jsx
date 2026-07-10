import React from "react";
import "./UserFilters.css";
import { FaSearch, FaFilter } from "react-icons/fa";

export default function UserFilters() {
  return (
    <div className="user-filters">
      <div className="filter-left">
        <button className="action-btn">Suspend</button>
        <button className="action-btn">Delete</button>
        <button className="action-btn">Approve</button>

        <select>
          <option>City</option>
          <option>London</option>
          <option>New York</option>
          <option>Berlin</option>
        </select>

        <select>
          <option>Experience</option>
          <option>Junior</option>
          <option>Mid</option>
          <option>Senior</option>
        </select>

        <select>
          <option>Status</option>
          <option>Active</option>
          <option>Pending</option>
          <option>Suspended</option>
        </select>
      </div>

      <div className="filter-right">
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input type="text" placeholder="Search users..." />
        </div>

        <button className="filter-btn">
          <FaFilter />
        </button>
      </div>
    </div>
  );
}