import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Courses.css";

function Courses() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch("http://localhost:8081/api/manage-courses")
      .then((res) => res.json())
      .then((data) => setCourses(data))
      .catch((err) => console.error(err));
  }, []);

  const filteredCourses = courses.filter(
    (course) =>
      course.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.code?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="courses-container">
      <header className="courses-header">
        <button
          className="back-btn"
          onClick={() => navigate("/student-dashboard")}
        >
          ⬅ Back
        </button>

        <h1 className="title">📚 Available Courses</h1>
        <p className="subtitle">
          Choose a course and start your learning journey 🚀
        </p>

        <input
          type="text"
          placeholder="🔍 Search courses..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-bar"
        />
      </header>

      <div className="courses-grid">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <div key={course.id} className="course-card">
              <div className="card-top">
                <h3>{course.title}</h3>
                <span className="course-code">{course.code}</span>
              </div>
              <p className="course-desc">
                {course.description || course.desc}
              </p>
              <p style={{ fontSize: "13px", color: "#6b7280" }}>
                📂 {course.category} | 🎯 {course.level}
              </p>
              <button className="enroll-btn">🚀 Enroll Now</button>
            </div>
          ))
        ) : (
          <p className="no-results">❌ No courses found</p>
        )}
      </div>
    </div>
  );
}

export default Courses;