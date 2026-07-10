import React, { useState } from "react";
import "./Notification.css";

import Sidebar from "../dash-com/Sidebar";
import Topbar from "../dash-com/Topbar";
import Footer1 from "../Layout/Footer1";

import notifications from "../data/notification";

import {
  FaBell,
  FaCheckCircle,
  FaUserPlus,
  FaMagic,
  FaCalendarAlt,
  FaFilter,
  FaChevronDown,
} from "react-icons/fa";

const Notification = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const getIcon = (type) => {
    switch (type) {
      case "match":
        return <FaMagic />;

      case "request":
        return <FaUserPlus />;

      case "accepted":
        return <FaCheckCircle />;

      default:
        return <FaBell />;
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar open={sidebarOpen} closeSidebar={() => setSidebarOpen(false)} />

      <div className="dashboard-main">
        <Topbar openSidebar={() => setSidebarOpen(true)} />

        <div className="notification-page">
          {/* Header */}
          <div className="notification-header">
            <div>
              <h1>Activity Timeline</h1>
              <p>Track your skill swaps, requests and community engagement.</p>
            </div>

            <div className="notification-actions">
              <button className="mark-btn">Mark all as read</button>

              <button className="filter-btn">
                <FaFilter />
                <span>Filter</span>
              </button>
            </div>
          </div>

          {/* Timeline */}
          {/* Timeline */}

          {notifications.length === 0 ? (
            <div className="notification-empty">
              <div className="empty-icon">
                <FaBell />
              </div>

              <h2>No Notifications Yet</h2>

              <p>
                You don't have any notifications yet.
                <br />
                Requests, skill matches and updates will appear here.
              </p>
            </div>
          ) : (
            <>
              <div className="timeline">
                {notifications.map((item) => (
                  <div className="timeline-item" key={item.id}>
                    <div className="timeline-icon">{getIcon(item.type)}</div>

                    <div className="notification-card">
                      <div className="card-top">
                        <span className={`badge ${item.type}`}>
                          {item.badge}
                        </span>

                        <span className="time">{item.time}</span>
                      </div>

                      <h3>{item.title}</h3>

                      <p>{item.message}</p>

                      {item.type === "match" && (
                        <div className="card-buttons">
                          <button className="primary-btn">View Profile</button>

                          <button className="secondary-btn">Dismiss</button>
                        </div>
                      )}

                      {item.type === "request" && (
                        <div className="card-buttons">
                          <button className="primary-btn">
                            Accept Request
                          </button>

                          <button className="secondary-btn">Decline</button>
                        </div>
                      )}

                      {item.type === "accepted" && (
                        <div className="card-buttons">
                          <button className="primary-btn">
                            <FaCalendarAlt />
                            Schedule Session
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="load-more">
                <button>
                  View Older Activity
                  <FaChevronDown />
                </button>
              </div>
            </>
          )}
        </div>

        <Footer1 />
      </div>
    </div>
  );
};

export default Notification;
