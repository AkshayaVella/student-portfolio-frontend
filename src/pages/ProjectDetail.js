import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./ProjectDetails.css";

function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:8081/api/manage-projects/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProject(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return (
    <div className="project-details-page">
      <p style={{ color: "white", textAlign: "center" }}>Loading...</p>
    </div>
  );

  if (!project) return (
    <div className="project-details-page">
      <p style={{ color: "white", textAlign: "center" }}>Project not found!</p>
    </div>
  );

  return (
    <div className="project-details-page">
      <div className="project-details-card">

        {/* Back Button */}
        <button
          onClick={() => navigate("/student/projects")}
          style={{
            background: "rgba(255,255,255,0.2)",
            border: "none",
            color: "white",
            padding: "8px 16px",
            borderRadius: "8px",
            cursor: "pointer",
            marginBottom: "20px",
            fontSize: "14px"
          }}
        >
          ⬅ Back to Projects
        </button>

        {/* Title */}
        <h1>🚀 {project.title}</h1>

        {/* Description */}
        <p className="project-description">{project.description}</p>

        {/* Category */}
        <h3>📂 Category</h3>
        <div className="tech-stack">
          <span className="tech-badge">{project.category}</span>
        </div>

        {/* Members */}
        {project.members && project.members.length > 0 && (
          <>
            <h3>👥 Team Members</h3>
            <div className="tech-stack">
              {project.members.map((member, index) => (
                <span key={index} className="tech-badge">{member}</span>
              ))}
            </div>
          </>
        )}

        {/* Progress */}
        <h3>📊 Progress</h3>
        <div style={{
          background: "rgba(255,255,255,0.2)",
          borderRadius: "12px",
          overflow: "hidden",
          height: "16px",
          margin: "10px 0"
        }}>
          <div style={{
            width: `${project.progress}%`,
            height: "100%",
            background: "linear-gradient(90deg, #00e676, #00c853)",
            borderRadius: "12px",
            transition: "0.3s"
          }} />
        </div>
        <p style={{ color: "#c8e6c9" }}>{project.progress}% Completed</p>

        {/* Status */}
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

        {/* Verification Status */}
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

      </div>
    </div>
  );
}

export default ProjectDetail;