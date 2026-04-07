import React, { useState, useEffect } from "react";
import "./ManageProjects.css";

function ManageProjects() {
  const [projects, setProjects] = useState([]);
  const [modal, setModal] = useState(false);
  const [edit, setEdit] = useState(null);

  const [form, setForm] = useState({
    title: "",
    category: "",
    description: "",
    progress: 0,
    status: "In Progress",
    members: "",
  });

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = () => {
    fetch("http://localhost:8081/api/manage-projects")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setProjects(data);
        } else if (Array.isArray(data.projects)) {
          setProjects(data.projects);
        } else {
          setProjects([]);
        }
      })
      .catch((err) => {
        console.error(err);
        setProjects([]);
      });
  };

  const handle = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const saveProject = async () => {
    if (!form.title.trim()) return;

    const payload = {
      ...form,
      progress: Number(form.progress),
      members:
        typeof form.members === "string"
          ? form.members.split(",").map((m) => m.trim()).filter((m) => m)
          : [],
    };

    try {
      if (edit) {
        await fetch(`http://localhost:8081/api/manage-projects/${edit.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        await fetch("http://localhost:8081/api/manage-projects", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      fetchProjects();

      setForm({
        title: "",
        category: "",
        description: "",
        progress: 0,
        status: "In Progress",
        members: "",
      });

      setEdit(null);
      setModal(false);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteProject = async (id) => {
    try {
      await fetch(`http://localhost:8081/api/manage-projects/${id}`, {
        method: "DELETE",
      });

      fetchProjects();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="projects-wrapper">
      <h1 className="title">🏗 Manage Projects</h1>

      <button className="add-btn" onClick={() => setModal(true)}>
        ➕ Add Project
      </button>

      <div className="projects-grid">
        {projects.length > 0 ? (
          projects.map((p) => (
            <div className="project-card" key={p.id}>
              <h2>{p.title}</h2>
              <span className="category">{p.category}</span>

              <p className="desc">{p.description}</p>

              <p className="meta">
                👥 Members: {Array.isArray(p.members) ? p.members.join(", ") : ""}
              </p>

              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${p.progress || 0}%` }}
                ></div>
              </div>

              <p className="status">📌 {p.status}</p>

              <div className="card-actions">
                <button
                  className="edit-btn"
                  onClick={() => {
                    setEdit(p);
                    setForm({
                      title: p.title || "",
                      category: p.category || "",
                      description: p.description || "",
                      progress: p.progress || 0,
                      status: p.status || "In Progress",
                      members: Array.isArray(p.members) ? p.members.join(",") : "",
                    });
                    setModal(true);
                  }}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteProject(p.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="no-projects">No projects found</p>
        )}
      </div>

      {modal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2>{edit ? "Edit Project" : "Create Project"}</h2>

            <input
              name="title"
              placeholder="Project Title"
              value={form.title}
              onChange={handle}
            />

            <input
              name="category"
              placeholder="Category (e.g., AI, Web Development)"
              value={form.category}
              onChange={handle}
            />

            <textarea
              name="description"
              placeholder="Description"
              value={form.description}
              onChange={handle}
            />

            <input
              type="number"
              name="progress"
              placeholder="Progress (%)"
              value={form.progress}
              onChange={handle}
            />

            <select
              name="status"
              value={form.status}
              onChange={handle}
            >
              <option>In Progress</option>
              <option>Completed</option>
              <option>Not Started</option>
            </select>

            <input
              name="members"
              placeholder="Team members (comma-separated)"
              value={form.members}
              onChange={handle}
            />

            <div className="modal-actions">
              <button className="save-btn" onClick={saveProject}>
                Save
              </button>

              <button
                className="cancel-btn"
                onClick={() => {
                  setModal(false);
                  setEdit(null);
                  setForm({
                    title: "",
                    category: "",
                    description: "",
                    progress: 0,
                    status: "In Progress",
                    members: "",
                  });
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ManageProjects;