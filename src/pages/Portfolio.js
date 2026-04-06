import React, { useState, useEffect } from "react";
import "./Portfolio.css";

function Portfolio() {
  const [formData, setFormData] = useState({
    about: "",
    skills: "",
    projects: "",
    achievements: "",
  });

  const [loading, setLoading] = useState(false);
  const [savedId, setSavedId] = useState(null);

  // ✅ Load saved portfolio from backend when page opens
  useEffect(() => {
    fetch("http://localhost:8081/api/portfolio")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.length > 0) {
          const saved = data[data.length - 1]; // get latest entry
          setSavedId(saved.id); // save ID for update later
          setFormData({
            about: saved.about || "",
            skills: saved.skills || "",
            projects: saved.projects || "",
            achievements: saved.achievements || "",
          });
        }
      })
      .catch((err) => console.error("Error loading portfolio:", err));
  }, []);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ SAVE OR UPDATE PORTFOLIO
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let response;

      if (savedId) {
        // ✅ UPDATE existing portfolio
        response = await fetch(`http://localhost:8081/api/portfolio/${savedId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });
      } else {
        // ✅ CREATE new portfolio
        response = await fetch("http://localhost:8081/api/portfolio", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });
      }

      if (response.ok) {
        const saved = await response.json();
        setSavedId(saved.id); // store ID for future updates
        alert("Portfolio saved successfully! ✅");
      } else {
        alert("Failed to save portfolio ❌");
      }
    } catch (error) {
      console.error(error);
      alert("Error connecting to server ❌");
    }

    setLoading(false);
  };

  return (
    <div className="portfolio-container">
      <h1>📁 My Portfolio</h1>
      <p className="portfolio-subtitle">
        Fill out your details to showcase your skills, projects, and achievements ✨
      </p>

      <form className="portfolio-form" onSubmit={handleSubmit}>
        <div className="portfolio-card">
          <h3>🌟 About Me</h3>
          <textarea
            name="about"
            placeholder="Write a short bio about yourself..."
            value={formData.about}
            onChange={handleChange}
            required
          />
        </div>

        <div className="portfolio-card">
          <h3>📚 Skills</h3>
          <textarea
            name="skills"
            placeholder="List your skills (comma separated)..."
            value={formData.skills}
            onChange={handleChange}
            required
          />
        </div>

        <div className="portfolio-card">
          <h3>🏗 Projects</h3>
          <textarea
            name="projects"
            placeholder="Describe your projects..."
            value={formData.projects}
            onChange={handleChange}
            required
          />
        </div>

        <div className="portfolio-card">
          <h3>🏆 Achievements</h3>
          <textarea
            name="achievements"
            placeholder="Mention your certifications, awards, or recognitions..."
            value={formData.achievements}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="portfolio-submit" disabled={loading}>
          {loading ? "Saving..." : "💾 Save Portfolio"}
        </button>
      </form>
    </div>
  );
}

export default Portfolio;