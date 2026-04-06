import React, { useEffect, useState } from "react";
import "./Reports.css";

function Reports() {
  const [studentStats, setStudentStats] = useState([]);
  const [courseStats, setCourseStats] = useState([]);
  const [taskStats, setTaskStats] = useState([]);

  useEffect(() => {
    // ✅ Student stats
    fetch("http://localhost:8081/api/students")
      .then((res) => res.json())
      .then((data) => {
        if (!data || data.length === 0) return;

        const statusCount = {};
        data.forEach((s) => {
          const status = s.status || "Unknown";
          statusCount[status] = (statusCount[status] || 0) + 1;
        });

        const stats = Object.entries(statusCount).map(([name, value], i) => ({
          id: i + 1,
          name: name,
          value: value,
        }));

        setStudentStats(stats);
      })
      .catch((err) => console.error("Students error:", err));

    // ✅ Course stats
    fetch("http://localhost:8081/api/manage-courses")
      .then((res) => res.json())
      .then((data) => {
        if (!data || data.length === 0) return;

        setCourseStats(
          data.map((c, i) => ({
            id: c.id || i + 1,
            name: c.code || c.title || `Course ${i + 1}`,
            value: c.students || 0,
          }))
        );
      })
      .catch((err) => console.error("Courses error:", err));

    // ✅ Task stats
    fetch("http://localhost:8081/api/tasks")
      .then((res) => res.json())
      .then((data) => {
        if (!data || data.length === 0) return;

        setTaskStats(
          data.map((t, i) => ({
            id: t.id || i + 1,
            name: t.title || `Task ${i + 1}`,
            value:
              t.status === "Completed"
                ? 100
                : t.status === "In Progress"
                ? 50
                : t.status === "Pending"
                ? 10
                : 0,
          }))
        );
      })
      .catch((err) => console.error("Tasks error:", err));
  }, []);

  return (
    <div
      className="reports-wrapper"
      style={{
        width: "100%",
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "20px",
        boxSizing: "border-box",
        overflowX: "hidden",
      }}
    >
      <h1 className="title">📊 Performance & Analytics Dashboard</h1>

      {/* STUDENT PERFORMANCE */}
      <div className="report-section" style={{ marginBottom: "32px" }}>
        <h2>👨‍🎓 Student Performance Overview</h2>
        <div
          className="chart-row"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            alignItems: "flex-end",
          }}
        >
          {studentStats.length > 0 ? (
            studentStats.map((item) => (
              <div
                className="chart-card"
                key={item.id}
                style={{
                  width: "160px",
                  padding: "16px",
                  boxSizing: "border-box",
                }}
              >
                <div
                  className="circle"
                  style={{
                    width: "90px",
                    height: "90px",
                    margin: "0 auto 10px",
                    borderRadius: "50%",
                    overflow: "hidden",
                    position: "relative",
                  }}
                >
                  <div
                    className="inner-circle"
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      width: "100%",
                      height: `${Math.min(item.value * 10, 100)}%`,
                      background:
                        item.name === "Completed"
                          ? "#22c55e"
                          : item.name === "On Track"
                          ? "#a78bfa"
                          : "#f59e0b",
                    }}
                  ></div>
                </div>
                <h3 style={{ fontSize: "18px", margin: "8px 0" }}>{item.name}</h3>
                <p style={{ margin: 0, fontSize: "15px" }}>{item.value} Students</p>
              </div>
            ))
          ) : (
            <p>Loading student data...</p>
          )}
        </div>
      </div>

      {/* COURSE PERFORMANCE */}
      <div className="report-section" style={{ marginBottom: "32px" }}>
        <h2>📘 Course-wise Enrollment</h2>
        <div
          className="bar-chart"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "22px",
            alignItems: "flex-end",
          }}
        >
          {courseStats.length > 0 ? (
            courseStats.map((item) => (
              <div
                key={item.id}
                className="bar-card"
                style={{
                  width: "90px",
                  textAlign: "center",
                  boxSizing: "border-box",
                }}
              >
                <div
                  className="bar"
                  style={{
                    height: `${Math.min(item.value * 2, 140)}px`,
                    background: "#7c3aed",
                    minHeight: "20px",
                    width: "50px",
                    margin: "0 auto 10px",
                    borderRadius: "12px",
                  }}
                ></div>
                <p style={{ margin: "6px 0", fontSize: "14px" }}>{item.name}</p>
                <span style={{ fontSize: "13px" }}>{item.value} Students</span>
              </div>
            ))
          ) : (
            <p>Loading course data...</p>
          )}
        </div>
      </div>

      {/* TASK PERFORMANCE */}
      <div className="report-section">
        <h2>📝 Task Completion Summary</h2>
        <div
          className="task-chart"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          {taskStats.length > 0 ? (
            taskStats.map((task) => (
              <div
                className="task-card"
                key={task.id}
                style={{
                  width: "320px",
                  maxWidth: "100%",
                  padding: "20px",
                  boxSizing: "border-box",
                }}
              >
                <h3 style={{ fontSize: "18px", marginBottom: "14px" }}>{task.name}</h3>
                <div
                  className="progress-bar"
                  style={{
                    width: "100%",
                    height: "10px",
                    borderRadius: "8px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    className="progress-fill"
                    style={{
                      width: `${task.value}%`,
                      height: "100%",
                      background:
                        task.value === 100
                          ? "#22c55e"
                          : task.value === 50
                          ? "#a78bfa"
                          : "#f59e0b",
                    }}
                  ></div>
                </div>
                <p style={{ marginTop: "12px", fontSize: "15px" }}>
                  {task.value}% Completed
                </p>
              </div>
            ))
          ) : (
            <p>Loading task data...</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Reports;