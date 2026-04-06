import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Assignments.css";

function Assignments() {
  const navigate = useNavigate();
  const [assignments, setAssignments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch("http://localhost:8081/api/tasks")
      .then((res) => res.json())
      .then((data) => setAssignments(data))
      .catch((err) => console.error(err));
  }, []);

  const filteredAssignments = assignments.filter(
    (a) =>
      a.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.student?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.priority?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="assignments-container">
      <header className="assignments-header">
        <button
          className="back-btn"
          onClick={() => navigate("/student-dashboard")}
        >
          ⬅ Back
        </button>

        <h1>📝 Assignments</h1>
        <p>Track and submit your course assignments 📌</p>

        <input
          type="text"
          placeholder="🔍 Search assignments..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-bar"
        />
      </header>

      <div className="assignments-grid">
        {filteredAssignments.length > 0 ? (
          filteredAssignments.map((a) => (
            <div key={a.id} className="assignment-card">
              <h2>{a.title}</h2>

              <p>
                <strong>👤 Assigned to:</strong> {a.student}
              </p>

              <p>
                <strong>📅 Due:</strong> {a.dueDate}
              </p>

              <p>
                <strong>⭐ Priority:</strong> {a.priority}
              </p>

              <p>{a.description}</p>

              <button
                className="submit-btn"
                onClick={() =>
                  navigate(`/student/assignments/${a.id}/submit`)
                }
              >
                Add Submission
              </button>

              <div className="status-box">
                <h3>Submission status</h3>
                <p>
                  <strong>Status:</strong> {a.status}
                </p>
              </div>
            </div>
          ))
        ) : (
          <p className="no-results">❌ No assignments found</p>
        )}
      </div>
    </div>
  );
}

export default Assignments;