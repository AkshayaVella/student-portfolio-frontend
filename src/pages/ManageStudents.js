import React, { useState, useEffect } from "react";
import "./ManageStudents.css";

function ManageStudents() {
  const [students, setStudents] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [feedbackText, setFeedbackText] = useState("");

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await fetch("http://localhost:8081/api/students");
      const text = await res.text();
      console.log("RAW STUDENTS RESPONSE:", text);

      const data = text ? JSON.parse(text) : [];
      console.log("PARSED STUDENTS RESPONSE:", data);

      let studentList = [];

      if (Array.isArray(data)) {
        studentList = data;
      } else if (data && Array.isArray(data.students)) {
        studentList = data.students;
      } else if (data && Array.isArray(data.data)) {
        studentList = data.data;
      } else {
        studentList = [];
      }

      setStudents(studentList);

      if (studentList.length > 0) {
        setSelectedId(studentList[0].id);
      } else {
        setSelectedId(null);
      }
    } catch (err) {
      console.error("Error fetching students:", err);
      setStudents([]);
      setSelectedId(null);
    }
  };

  const selectedStudent = Array.isArray(students)
    ? students.find((s) => s.id === selectedId)
    : null;

  const handleProgressChange = async (studentId, projectId, value) => {
    const val = Number(value);

    const updatedStudents = Array.isArray(students)
      ? students.map((s) =>
          s.id === studentId
            ? {
                ...s,
                projects: Array.isArray(s.projects)
                  ? s.projects.map((p) =>
                      p.id === projectId ? { ...p, progress: val } : p
                    )
                  : [],
              }
            : s
        )
      : [];

    setStudents(updatedStudents);

    const updatedStudent = updatedStudents.find((s) => s.id === studentId);

    try {
      await fetch(`http://localhost:8081/api/students/${studentId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedStudent),
      });
    } catch (err) {
      console.error("Error updating progress:", err);
    }
  };

  const handleAddFeedback = async () => {
    if (!feedbackText.trim() || !selectedStudent) return;

    const updatedStudents = Array.isArray(students)
      ? students.map((s) =>
          s.id === selectedStudent.id
            ? {
                ...s,
                feedback: [...(Array.isArray(s.feedback) ? s.feedback : []), feedbackText.trim()],
              }
            : s
        )
      : [];

    setStudents(updatedStudents);
    setFeedbackText("");

    const updatedStudent = updatedStudents.find((s) => s.id === selectedStudent.id);

    try {
      await fetch(`http://localhost:8081/api/students/${selectedStudent.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedStudent),
      });
    } catch (err) {
      console.error("Error saving feedback:", err);
    }
  };

  return (
    <div className="ms-wrapper">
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
            {Array.isArray(students)
              ? students.reduce((acc, s) => acc + (s.projects?.length || 0), 0)
              : 0}
          </div>
          <div className="pill pill-purple">👨‍🏫 Admin View</div>
        </div>
      </header>

      <div className="ms-layout">
        <section className="ms-student-list">
          <h2>Students</h2>
          <ul>
            {Array.isArray(students) && students.length > 0 ? (
              students.map((student) => (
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
              ))
            ) : (
              <li className="student-item">No students found</li>
            )}
          </ul>
        </section>

        <section className="ms-details">
          {selectedStudent ? (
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

              <h3 className="section-title">Project Overview</h3>

              <div className="projects-grid">
                {Array.isArray(selectedStudent.projects) &&
                selectedStudent.projects.length > 0 ? (
                  selectedStudent.projects.map((project) => (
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
                        value={project.progress || 0}
                        onChange={(e) =>
                          handleProgressChange(
                            selectedStudent.id,
                            project.id,
                            e.target.value
                          )
                        }
                      />
                    </div>
                  ))
                ) : (
                  <p>No projects available</p>
                )}
              </div>

              <h3 className="section-title">Feedback</h3>

              <div className="feedback-section">
                <div>
                  {Array.isArray(selectedStudent.feedback) &&
                  selectedStudent.feedback.length > 0 ? (
                    selectedStudent.feedback.map((f, i) => (
                      <p key={i}>💬 {f}</p>
                    ))
                  ) : (
                    <p>No feedback yet</p>
                  )}
                </div>

                <textarea
                  placeholder="Type feedback..."
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                />

                <button onClick={handleAddFeedback}>Send Feedback</button>
              </div>
            </>
          ) : (
            <p>No student selected</p>
          )}
        </section>
      </div>
    </div>
  );
}

export default ManageStudents;