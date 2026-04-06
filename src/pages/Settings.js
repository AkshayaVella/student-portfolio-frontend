// src/pages/Settings.js
import React, { useState, useEffect } from "react";
import "./Settings.css";

function Settings() {
  const [theme, setTheme] = useState("light");
  const [notifications, setNotifications] = useState(true);

  // ✅ LOAD SETTINGS FROM BACKEND
  useEffect(() => {
    fetch("http://localhost:8081/api/settings")
      .then((res) => res.json())
      .then((data) => {
        setTheme(data.theme);
        setNotifications(data.notifications);
      })
      .catch((err) => console.error(err));
  }, []);

  // ✅ SAVE SETTINGS TO BACKEND
  const saveSettings = async (newTheme, newNotifications) => {
    try {
      await fetch("http://localhost:8081/api/settings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          theme: newTheme,
          notifications: newNotifications,
        }),
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className={`settings-container ${theme}-theme`}>
      <h1 className="settings-title">⚙ Settings</h1>
      <p className="settings-subtitle">Customize your experience ✨</p>

      <div className="settings-grid">

        {/* 🎨 THEME */}
        <div className="settings-card">
          <h2>🎨 Theme</h2>
          <p>Select your preferred theme</p>

          <div className="theme-options">
            <button
              className={theme === "light" ? "active" : ""}
              onClick={() => {
                setTheme("light");
                saveSettings("light", notifications);
              }}
            >
              🌞 Light
            </button>

            <button
              className={theme === "dark" ? "active" : ""}
              onClick={() => {
                setTheme("dark");
                saveSettings("dark", notifications);
              }}
            >
              🌙 Dark
            </button>
          </div>
        </div>

        {/* 🔔 NOTIFICATIONS */}
        <div className="settings-card">
          <h2>🔔 Notifications</h2>
          <p>Enable or disable app notifications</p>

          <label className="switch">
            <input
              type="checkbox"
              checked={notifications}
              onChange={() => {
                const newVal = !notifications;
                setNotifications(newVal);
                saveSettings(theme, newVal);
              }}
            />
            <span className="slider"></span>
          </label>
        </div>

        {/* 👤 ACCOUNT */}
        <div className="settings-card">
          <h2>👤 Account</h2>
          <p>Manage your profile and security</p>

          <button className="btn">Edit Profile</button>
          <button className="btn danger">Logout</button>
        </div>

      </div>
    </div>
  );
}

export default Settings;