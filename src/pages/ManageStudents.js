import React, { useState, useEffect } from "react";
import "./ManageStudents.css";

function ManageStudents() {
  const [students, setStudents] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [feedbackText, setFeedbackText] = useState("");

  // ✅ FETCH STUDENTS FROM BACKEND
  useEffect(() => {
    fetch("http://localhost:8081/api/students")
      .then((res) => res.json())
      .then((data) => {
        setStudents(data);
        if (data.length > 0) {
          setSelectedId(data[0].id);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  const selectedStudent = students.find((s) => s.id === selectedId);

  // ✅ UPDATE PROJECT PROGRESS (AUTO SAVE)
  const handleProgressChange = (studentId, projectId, value) => {
    const val = Number(value);

    const updatedStudents = students.map((s) =>
      s.id === studentId
        ? {
            ...s,
            projects: s.projects.map((p) =>
              p.id === projectId ? { ...p, progress: val } : p
            ),
          }
        : s
    );

    setStudents(updatedStudents);

    // 🔥 SAVE TO BACKEND
    fetch(`http://localhost:8081/api/students/${studentId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(
        updatedStudents.find((s) => s.id === studentId)
      ),
    });
  };

  // ✅ ADD FEEDBACK (AUTO SAVE)
  const handleAddFeedback = () => {
    if (!feedbackText.trim()) return;

    const updatedStudents = students.map((s) =>
      s.id === selectedStudent.id
        ? {
            ...s,
            feedback: [...(s.feedback || []), feedbackText.trim()],
          }
        : s
    );

    setStudents(updatedStudents);
    setFeedbackText("");

    // 🔥 SAVE TO BACKEND
    fetch(`http://localhost:8081/api/students/${selectedStudent.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(
        updatedStudents.find((s) => s.id === selectedStudent.id)
      ),
    });
  };

  return (
    <div className="ms-wrapper">
      {/* HEADER */}
      <header className="ms-header">
        <div>
          <h1>👥 Manage Students</h1>
          <p>
            Track project portfolios, monitor progress and share feedback with
            students.
          </p>
        </div>

        <div className="ms-header-info">
          <div className="pill pill-green">
            ✅ Active Projects:{" "}
            {students.reduce((acc, s) => acc + (s.projects?.length || 0), 0)}
          </div>
          <div className="pill pill-purple">👨‍🏫 Admin View</div>
        </div>
      </header>

      <div className="ms-layout">
        {/* LEFT SIDE */}
        <section className="ms-student-list">
          <h2>Students</h2>
          <ul>
            {students.map((student) => (
              <li
                key={student.id}
                className={
                  student.id === selectedId
                    ? "student-item active"
                    : "student-item"
                }
                onClick={() => setSelectedId(student.id)}
              >
                <div className="student-main">
                  <span className="avatar">
                    {student.name?.charAt(0).toUpperCase()}
                  </span>

                  <div>
                    <h3>{student.name}</h3>
                    <p>{student.regNo}</p>
                  </div>
                </div>

                <div className="student-meta">
                  <span className="tag">{student.status}</span>
                  <span className="tag subtle">
                    📁 {student.projects?.length || 0} projects
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* RIGHT SIDE */}
        <section className="ms-details">
          {selectedStudent && (
            <>
              <div className="ms-details-header">
                <div>
                  <h2>{selectedStudent.name}</h2>
                  <p>
                    {selectedStudent.course} • {selectedStudent.year} •{" "}
                    {selectedStudent.regNo}
                  </p>

                  <a
                    href={selectedStudent.portfolioLink}
                    target="_blank"
                    rel="noreferrer"
                    className="portfolio-link"
                  >
                    🌐 View Portfolio
                  </a>
                </div>

                <div className="ms-details-badges">
                  <div className="pill pill-blue">
                    📁 {selectedStudent.projects?.length || 0} Projects
                  </div>
                  <div className="pill pill-orange">
                    🎯 Status: {selectedStudent.status}
                  </div>
                </div>
              </div>

              {/* PROJECTS */}
              <h3 className="section-title">Project Overview</h3>

              <div className="projects-grid">
                {selectedStudent.projects?.map((project) => (
                  <div className="project-card" key={project.id}>
                    <h4>{project.title}</h4>
                    <p>{project.description}</p>

                    <p>
                      🧩 <b>{project.milestone}</b>
                    </p>

                    <p>⏱ {project.lastUpdated}</p>

                    <div className="progress-row">
                      <span>Progress</span>
                      <span>{project.progress}%</span>
                    </div>

                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={project.progress}
                      onChange={(e) =>
                        handleProgressChange(
                          selectedStudent.id,
                          project.id,
                          e.target.value
                        )
                      }
                    />
                  </div>
                ))}
              </div>

              {/* FEEDBACK */}
              <h3 className="section-title">Feedback</h3>

              <div className="feedback-section">
                <div>
                  {selectedStudent.feedback?.map((f, i) => (
                    <p key={i}>💬 {f}</p>
                  ))}
                </div>

                <textarea
                  placeholder="Type feedback..."
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                />

                <button onClick={handleAddFeedback}>
                  Send Feedback
                </button>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

export default ManageStudents;