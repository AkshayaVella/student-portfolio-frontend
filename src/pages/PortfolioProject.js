import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ProjectDetails.css";

function PortfolioProject() {
  const navigate = useNavigate();
  const [project, setProject] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8081/api/manage-projects")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find(p =>
          p.title?.toLowerCase().includes("portfolio") ||
          p.category?.toLowerCase().includes("portfolio")
        );
        setProject(found || null);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="project-details-page">
      <div className="project-details-card">

        <button
          onClick={() => navigate("/student/projects")}
          style={{
            background: "rgba(255,255,255,0.2)",
            border: "none",
            color: "white",
            padding: "8px 16px",
            borderRadius: "8px",
            cursor: "pointer",
            marginBottom: "20px"
          }}
        >
          ⬅ Back to Projects
        </button>

        <h1>🌐 Portfolio Website</h1>

        <p className="project-description">
          {project?.description ||
            "A personal portfolio website to showcase projects, skills, and achievements professionally."}
        </p>

        <h3>💻 Tech Stack</h3>
        <div className="tech-stack">
          <span className="tech-badge">HTML</span>
          <span className="tech-badge">CSS</span>
          <span className="tech-badge">JavaScript</span>
        </div>

        <h3>✨ Features</h3>
        <ul className="features-list">
          <li>✅ Responsive design</li>
          <li>✅ Project showcase with filtering</li>
          <li>✅ Contact form with email integration</li>
          <li>✅ Smooth animations & transitions</li>
        </ul>

        {project && (
          <>
            <h3>📊 Progress</h3>
            <div style={{
              background: "rgba(255,255,255,0.2)",
              borderRadius: "12px",
              overflow: "hidden",
              height: "12px",
              margin: "8px 0"
            }}>
              <div style={{
                width: `${project.progress}%`,
                height: "100%",
                background: "linear-gradient(90deg, #00e676, #00c853)",
                borderRadius: "12px"
              }} />
            </div>
            <p style={{ color: "#c8e6c9" }}>{project.progress}% Completed</p>

            <h3>📌 Status</h3>
            <p style={{
              background: project.status === "Completed"
                ? "rgba(0,230,118,0.2)"
                : "rgba(255,193,7,0.2)",
              padding: "8px 16px",
              borderRadius: "10px",
              display: "inline-block",
              color: project.status === "Completed" ? "#00e676" : "#ffc107",
              fontWeight: "bold"
            }}>
              {project.status === "Completed" ? "✅" : "⏳"} {project.status}
            </p>

            <h3>🔍 Admin Verification</h3>
            <p style={{
              background: project.verified
                ? "rgba(0,230,118,0.2)"
                : "rgba(255,152,0,0.2)",
              padding: "8px 16px",
              borderRadius: "10px",
              display: "inline-block",
              color: project.verified ? "#00e676" : "#ff9800",
              fontWeight: "bold"
            }}>
              {project.verified ? "✅ Verified by Admin" : "⏳ Pending Verification"}
            </p>
          </>
        )}

      </div>
    </div>
  );
}

export default PortfolioProject;