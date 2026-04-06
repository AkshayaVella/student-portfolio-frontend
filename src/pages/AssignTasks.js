import React, { useState, useEffect } from "react";
import "./AssignTasks.css";

function AssignTasks() {
  const [tasks, setTasks] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editTask, setEditTask] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    student: "",
    dueDate: "",
    priority: "Low",
    status: "Pending",
  });

  // ✅ FETCH FROM BACKEND
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = () => {
    fetch("http://localhost:8081/api/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch((err) => console.error(err));
  };

  // ✨ FORM CHANGE
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ➕ ADD / ✏ EDIT TASK
  const saveTask = async () => {
    if (!form.title.trim()) return;

    try {
      if (editTask) {
        // ✅ UPDATE
        await fetch(`http://localhost:8081/api/tasks/${editTask.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      } else {
        // ✅ ADD
        await fetch("http://localhost:8081/api/tasks", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      }

      fetchTasks(); // 🔥 reload

      // RESET
      setModalOpen(false);
      setEditTask(null);
      setForm({
        title: "",
        description: "",
        student: "",
        dueDate: "",
        priority: "Low",
        status: "Pending",
      });

    } catch (err) {
      console.error(err);
    }
  };

  // 🗑 DELETE
  const deleteTask = async (id) => {
    try {
      await fetch(`http://localhost:8081/api/tasks/${id}`, {
        method: "DELETE",
      });

      fetchTasks();

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="tasks-wrapper">
      <h1 className="title">📝 Assign Tasks</h1>

      {/* ➕ ADD BUTTON */}
      <button className="add-task-btn" onClick={() => setModalOpen(true)}>
        ➕ Assign New Task
      </button>

      {/* TASKS GRID */}
      <div className="tasks-grid">
        {tasks.map((task) => (
          <div className="task-card" key={task.id}>
            <h2>{task.title}</h2>
            <p className="desc">{task.description}</p>

            <p className="meta">👤 {task.student}</p>
            <p className="meta">📅 Due: {task.dueDate}</p>
            <p className="meta">⭐ Priority: {task.priority}</p>
            <p className="meta status">📌 Status: {task.status}</p>

            <div className="task-footer">
              <button
                className="edit-btn"
                onClick={() => {
                  setEditTask(task);
                  setForm(task);
                  setModalOpen(true);
                }}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteTask(task.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {modalOpen && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2>{editTask ? "Edit Task" : "Assign New Task"}</h2>

            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Task Title"
            />

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Task Description"
            />

            <input
              name="student"
              value={form.student}
              onChange={handleChange}
              placeholder="Assign to (Student Name)"
            />

            <input
              type="date"
              name="dueDate"
              value={form.dueDate}
              onChange={handleChange}
            />

            <select
              name="priority"
              value={form.priority}
              onChange={handleChange}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            <div className="modal-actions">
              <button onClick={saveTask} className="save-btn">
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
    </div>
  );
}

export default AssignTasks;