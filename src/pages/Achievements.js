import React, { useState, useEffect } from "react";
import Confetti from "react-confetti";
import "./Achievements.css";

function Achievements() {
  const [view, setView] = useState("grid");
  const [year, setYear] = useState("All");
  const [search, setSearch] = useState("");
  const [showConfetti, setShowConfetti] = useState(false);
  const [achievements, setAchievements] = useState([]);

  // ✅ Modal state
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    year: "",
    medal: "🏅",
  });

  // ✅ FETCH FROM BACKEND
  useEffect(() => {
    fetchAchievements();
  }, []);

  const fetchAchievements = () => {
    fetch("http://localhost:8081/api/achievements")
      .then((res) => res.json())
      .then((data) => setAchievements(data))
      .catch((err) => console.error(err));
  };

  // 🎉 Confetti on load
  useEffect(() => {
    if (achievements.length > 0) {
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [achievements]);

  // Unique years
  const years = ["All", ...new Set(achievements.map((a) => a.year))];

  // Filter
  const filteredAchievements = achievements.filter((a) => {
    const matchesYear = year === "All" || a.year === year;
    const matchesSearch =
      a.title?.toLowerCase().includes(search.toLowerCase()) ||
      a.description?.toLowerCase().includes(search.toLowerCase());
    return matchesYear && matchesSearch;
  });

  // ✅ HANDLE FORM CHANGE
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ ADD ACHIEVEMENT WITH FORM DATA
  const handleSubmit = async () => {
    if (!form.title.trim() || !form.description.trim()) {
      alert("Please fill in Title and Description!");
      return;
    }

    const newAch = {
      title: form.title,
      description: form.description,
      date: form.date || new Date().toLocaleDateString(),
      year: form.year || new Date().getFullYear().toString(),
      medal: form.medal || "🏅",
    };

    try {
      const response = await fetch("http://localhost:8081/api/achievements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newAch),
      });

      const saved = await response.json();
      setAchievements((prev) => [...prev, saved]);

      // Reset form and close modal
      setForm({ title: "", description: "", date: "", year: "", medal: "🏅" });
      setShowModal(false);

      // 🎉 Confetti
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 4000);

    } catch (err) {
      console.error(err);
      alert("Error adding achievement ❌");
    }
  };

  // ✅ DELETE ACHIEVEMENT
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this achievement?")) return;
    try {
      await fetch(`http://localhost:8081/api/achievements/${id}`, {
        method: "DELETE",
      });
      setAchievements((prev) => prev.filter((a) => a.id !== id));
    } catch (err) {
      console.error(err);
      alert("Error deleting achievement ❌");
    }
  };

  return (
    <div className="achievements-container">

      {/* 🎉 Confetti */}
      {showConfetti && <Confetti recycle={false} numberOfPieces={300} />}

      <h1 className="achievements-title">🌟 My Achievements 🌟</h1>

      <p className="achievements-subtitle">
        A showcase of my milestones, awards & contributions 🚀
      </p>

      {/* CONTROLS */}
      <div className="controls">

        {/* SEARCH */}
        <input
          type="text"
          className="search-bar"
          placeholder="🔍 Search achievements..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* YEAR FILTER */}
        <select
          className="year-filter"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        >
          {years.map((yr, i) => (
            <option key={i} value={yr}>{yr}</option>
          ))}
        </select>

        {/* VIEW TOGGLE */}
        <div className="toggle-buttons">
          <button
            className={view === "grid" ? "active" : ""}
            onClick={() => setView("grid")}
          >
            🔲 Grid
          </button>
          <button
            className={view === "timeline" ? "active" : ""}
            onClick={() => setView("timeline")}
          >
            📅 Timeline
          </button>
        </div>

        {/* ADD BUTTON - now opens modal */}
        <button className="add-btn" onClick={() => setShowModal(true)}>
          ➕ Add Achievement
        </button>
      </div>

      {/* ✅ MODAL FORM */}
      {showModal && (
        <div style={{
          position: "fixed", inset: 0,
          background: "rgba(0,0,0,0.6)",
          display: "flex", justifyContent: "center",
          alignItems: "center", zIndex: 1000
        }}>
          <div style={{
            background: "white", padding: "30px",
            borderRadius: "18px", width: "420px",
            color: "#333"
          }}>
            <h2 style={{ marginBottom: "15px" }}>🏆 Add Achievement</h2>

            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Achievement Title *"
              style={{
                width: "100%", padding: "10px",
                marginBottom: "10px", borderRadius: "8px",
                border: "1px solid #ddd"
              }}
            />

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Description *"
              style={{
                width: "100%", padding: "10px",
                marginBottom: "10px", borderRadius: "8px",
                border: "1px solid #ddd", minHeight: "80px"
              }}
            />

            <input
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
              style={{
                width: "100%", padding: "10px",
                marginBottom: "10px", borderRadius: "8px",
                border: "1px solid #ddd"
              }}
            />

            <input
              name="year"
              value={form.year}
              onChange={handleChange}
              placeholder="Year (e.g. 2024)"
              style={{
                width: "100%", padding: "10px",
                marginBottom: "10px", borderRadius: "8px",
                border: "1px solid #ddd"
              }}
            />

            <select
              name="medal"
              value={form.medal}
              onChange={handleChange}
              style={{
                width: "100%", padding: "10px",
                marginBottom: "15px", borderRadius: "8px",
                border: "1px solid #ddd"
              }}
            >
              <option value="🏅">🏅 Medal</option>
              <option value="🏆">🏆 Trophy</option>
              <option value="⭐">⭐ Star</option>
              <option value="🎖️">🎖️ Badge</option>
              <option value="🥇">🥇 Gold</option>
              <option value="🎓">🎓 Graduation</option>
              <option value="🚀">🚀 Milestone</option>
            </select>

            <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  padding: "10px 20px", borderRadius: "10px",
                  border: "none", background: "#e5e7eb",
                  cursor: "pointer"
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                style={{
                  padding: "10px 20px", borderRadius: "10px",
                  border: "none", background: "#8b5cf6",
                  color: "white", cursor: "pointer"
                }}
              >
                Save ✅
              </button>
            </div>
          </div>
        </div>
      )}

      {/* GRID VIEW */}
      {view === "grid" && (
        <div className="achievements-grid">
          {filteredAchievements.length > 0 ? (
            filteredAchievements.map((ach) => (
              <div key={ach.id} className="achievement-card">
                <div className="medal">{ach.medal}</div>
                <h2 className="card-header">{ach.title}</h2>
                <p className="card-desc">{ach.description}</p>
                <span className="achievement-date">{ach.date}</span>

                {/* ✅ DELETE BUTTON */}
                <button
                  onClick={() => handleDelete(ach.id)}
                  style={{
                    marginTop: "10px", padding: "6px 14px",
                    background: "#ef4444", color: "white",
                    border: "none", borderRadius: "8px",
                    cursor: "pointer", fontSize: "13px"
                  }}
                >
                  🗑 Delete
                </button>
              </div>
            ))
          ) : (
            <p className="no-results">❌ No achievements found.</p>
          )}
        </div>
      )}

      {/* TIMELINE VIEW */}
      {view === "timeline" && (
        <div className="timeline">
          {filteredAchievements.length > 0 ? (
            filteredAchievements.map((ach) => (
              <div key={ach.id} className="timeline-item">
                <div className="timeline-dot">{ach.medal}</div>
                <div className="timeline-content">
                  <h2>{ach.title}</h2>
                  <p>{ach.description}</p>
                  <span className="timeline-date">{ach.date}</span>

                  {/* ✅ DELETE BUTTON */}
                  <button
                    onClick={() => handleDelete(ach.id)}
                    style={{
                      marginTop: "8px", padding: "5px 12px",
                      background: "#ef4444", color: "white",
                      border: "none", borderRadius: "8px",
                      cursor: "pointer", fontSize: "12px"
                    }}
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="no-results">❌ No achievements found.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default Achievements;