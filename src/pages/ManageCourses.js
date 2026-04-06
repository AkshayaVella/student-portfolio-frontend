import React, { useState, useEffect } from "react";
import "./ManageCourses.css";

function ManageCourses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);

  const [form, setForm] = useState({
    title: "",
    code: "",
    description: "",
    category: "",
    level: "",
    students: 0,
  });

  // ✅ FETCH FROM BACKEND
  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = () => {
    fetch("http://localhost:8081/api/manage-courses")
      .then((res) => res.json())
      .then((data) => setCourses(data))
      .catch((err) => console.error(err));
  };

  // 🔍 FILTER
  const filteredCourses = courses.filter((c) =>
    c.title?.toLowerCase().includes(search.toLowerCase())
  );

  // ✨ FORM CHANGE
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ➕ ADD / ✏ EDIT COURSE
  const handleSubmit = async () => {
    if (!form.title.trim()) return;

    try {
      if (editingCourse) {
        // ✅ UPDATE
        await fetch(
          `http://localhost:8081/api/manage-courses/${editingCourse.id}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
          }
        );
        setToast("Course updated successfully!");
      } else {
        // ✅ ADD
        await fetch("http://localhost:8081/api/manage-courses", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        setToast("Course added successfully!");
      }

      fetchCourses(); // 🔥 reload data

      // RESET
      setForm({
        title: "",
        code: "",
        description: "",
        category: "",
        level: "",
        students: 0,
      });

      setEditingCourse(null);
      setModalOpen(false);

    } catch (err) {
      console.error(err);
      setToast("Error occurred!");
    }

    setTimeout(() => setToast(""), 3000);
  };

  // 🗑 DELETE
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8081/api/manage-courses/${id}`, {
        method: "DELETE",
      });

      setToast("Course deleted!");
      fetchCourses();

    } catch (err) {
      console.error(err);
      setToast("Delete failed!");
    }

    setTimeout(() => setToast(""), 3000);
  };

  // ✏ EDIT LOAD
  const handleEdit = (course) => {
    setEditingCourse(course);
    setForm(course);
    setModalOpen(true);
  };

  return (
    <div className="courses-wrapper">
      <h1 className="title">📚 Manage Courses</h1>

      {/* 🔍 SEARCH */}
      <input
        type="text"
        placeholder="Search courses..."
        className="search-input"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* COURSES GRID */}
      <div className="courses-grid">
        {filteredCourses.map((course) => (
          <div className="course-card" key={course.id}>
            <h2>{course.title}</h2>
            <span className="course-code">{course.code}</span>

            <p className="category">📂 {course.category}</p>
            <p className="level">🎯 Level: {course.level}</p>

            <p className="desc">{course.description}</p>

            <div className="course-footer">
              <span className="students-count">
                👥 {course.students} Students
              </span>

              <button
                className="edit-btn"
                onClick={() => handleEdit(course)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => handleDelete(course.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ➕ ADD BUTTON */}
      <button className="add-course-btn" onClick={() => setModalOpen(true)}>
        ➕ Add New Course
      </button>

      {/* MODAL */}
      {modalOpen && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2>{editingCourse ? "Edit Course" : "Add New Course"}</h2>

            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Course Title"
            />
            <input
              name="code"
              value={form.code}
              onChange={handleChange}
              placeholder="Course Code"
            />
            <input
              name="category"
              value={form.category}
              onChange={handleChange}
              placeholder="Category"
            />
            <input
              name="level"
              value={form.level}
              onChange={handleChange}
              placeholder="Level"
            />
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Course Description"
            />

            <div className="modal-actions">
              <button onClick={handleSubmit} className="save-btn">
                Save
              </button>

              <button
                onClick={() => setModalOpen(false)}
                className="cancel-btn"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 🔔 TOAST */}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default ManageCourses;