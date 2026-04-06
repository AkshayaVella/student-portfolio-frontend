import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Projects.css";

function Projects() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8081/api/manage-projects")
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="projects-page">
      <h1 className="projects-title">🚀 My Projects</h1>
      <p className="projects-subtitle">
        Explore some of the exciting projects I've worked on.
      </p>

      <div className="projects-container">
        {projects.length > 0 ? (
          projects.map((project) => (
            <div
              key={project.id}
              className="project-card"
              onClick={() => navigate(`/student/projects/${project.id}`)}
            >
              <h2>{project.title}</h2>
              <p>{project.description}</p>

              <div className="tech-stack">
                <span className="tech-badge">{project.category}</span>
              </div>

              <p style={{ fontSize: "13px", color: "#4b5563" }}>
                👥 Members: {project.members?.join(", ")}
              </p>

              <div className="progress">
                Progress: {project.progress}%
              </div>

              <div className="status">
                Status: {project.status}
              </div>
            </div>
          ))
        ) : (
          <p>No projects found</p>
        )}
      </div>
    </div>
  );
}

export default Projects;