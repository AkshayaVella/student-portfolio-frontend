import React, { useState, useEffect } from "react";
import "./AdminSettings.css";

function AdminSettings() {

  const [settingsId, setSettingsId] = useState(null);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    theme: "gradient",
    notifications: true,
  });

  // ✅ FETCH SETTINGS FROM BACKEND
  useEffect(() => {
    fetch("http://localhost:8081/api/admin-settings")
      .then((res) => res.json())
      .then((data) => {
        if (data.length > 0) {
          const s = data[0];

          setSettingsId(s.id);

          setForm({
            fullName: s.fullName || "",
            email: s.email || "",
            password: s.password || "",
            theme: s.theme || "gradient",
            notifications: s.notifications,
          });
        }
      })
      .catch((err) => console.error(err));
  }, []);

  // ✏️ HANDLE INPUT
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // 💾 SAVE / UPDATE
  const saveSettings = async () => {
    try {
      if (settingsId) {
        // UPDATE
        await fetch(`http://localhost:8081/api/admin-settings/${settingsId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      } else {
        // CREATE
        const res = await fetch("http://localhost:8081/api/admin-settings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });

        const data = await res.json();
        setSettingsId(data.id);
      }

      alert("Settings saved successfully ✅");

    } catch (err) {
      console.error(err);
      alert("Error saving settings ❌");
    }
  };

  return (
    <div className="settings-wrapper">

      <h1 className="title">⚙ Admin Settings</h1>

      {/* PROFILE */}
      <div className="settings-card">
        <h2>👤 Profile Information</h2>

        <div className="input-group">
          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        <button className="save-btn" onClick={saveSettings}>
          Save Profile
        </button>
      </div>

      {/* PASSWORD */}
      <div className="settings-card">
        <h2>🔐 Change Password</h2>

        <div className="input-group">
          <label>New Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
          />
        </div>

        <button className="save-btn" onClick={saveSettings}>
          Update Password
        </button>
      </div>

      {/* THEME */}
      <div className="settings-card">
        <h2>🎨 Theme Settings</h2>

        <div className="theme-options">
          <label>
            <input
              type="radio"
              name="theme"
              value="light"
              checked={form.theme === "light"}
              onChange={handleChange}
            />
            Light Mode
          </label>

          <label>
            <input
              type="radio"
              name="theme"
              value="dark"
              checked={form.theme === "dark"}
              onChange={handleChange}
            />
            Dark Mode
          </label>

          <label>
            <input
              type="radio"
              name="theme"
              value="gradient"
              checked={form.theme === "gradient"}
              onChange={handleChange}
            />
            Gradient Mode
          </label>
        </div>

        <button className="save-btn" onClick={saveSettings}>
          Apply Theme
        </button>
      </div>

      {/* NOTIFICATIONS */}
      <div className="settings-card">
        <h2>🔔 Notifications</h2>

        <label className="toggle">
          <input
            type="checkbox"
            name="notifications"
            checked={form.notifications}
            onChange={handleChange}
          />
          <span className="slider"></span>
        </label>

        <p>
          {form.notifications
            ? "Notifications enabled"
            : "Notifications disabled"}
        </p>

        <button className="save-btn" onClick={saveSettings}>
          Save Changes
        </button>
      </div>

    </div>
  );
}

export default AdminSettings;