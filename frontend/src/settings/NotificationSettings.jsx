import React, { useState } from "react";
import "./NotificationSettings.css";
import {
  FaBell,
  FaEnvelope,
  FaUserFriends,
  FaCalendarAlt,
} from "react-icons/fa";

const NotificationSettings = () => {
  const [notifications, setNotifications] = useState({
    exchangeRequest: true,
    messages: true,
    reminders: true,
    community: false,
    newsletter: false,
  });

  const toggle = (key) => {
    setNotifications({
      ...notifications,
      [key]: !notifications[key],
    });
  };

  const Item = ({ icon, title, desc, value, onClick }) => (
    <div className="notify-item">

      <div className="notify-left">

        <div className="notify-icon">
          {icon}
        </div>

        <div>

          <h4>{title}</h4>

          <p>{desc}</p>

        </div>

      </div>

      <label className="switch">

        <input
          type="checkbox"
          checked={value}
          onChange={onClick}
        />

        <span className="slider"></span>

      </label>

    </div>
  );

  return (
    <div className="notification-settings">

      <div className="notification-card">

        <div className="notification-header">

          <h2>
            <FaBell />
            Notification Settings
          </h2>

          <p>
            Choose which notifications you'd like to receive.
          </p>

        </div>

        <Item
          icon={<FaUserFriends />}
          title="Skill Exchange Requests"
          desc="Receive notifications when someone sends you a request."
          value={notifications.exchangeRequest}
          onClick={() => toggle("exchangeRequest")}
        />

        

        <Item
          icon={<FaCalendarAlt />}
          title="Session Reminders"
          desc="Get reminders before your scheduled sessions."
          value={notifications.reminders}
          onClick={() => toggle("reminders")}
        />

        <Item
          icon={<FaBell />}
          title="Community Updates"
          desc="Latest announcements and community activity."
          value={notifications.community}
          onClick={() => toggle("community")}
        />

        <Item
          icon={<FaEnvelope />}
          title="Email Newsletter"
          desc="Monthly newsletter and product updates."
          value={notifications.newsletter}
          onClick={() => toggle("newsletter")}
        />

        <button className="notify-save">
          Save Preferences
        </button>

      </div>

    </div>
  );
};

export default NotificationSettings;