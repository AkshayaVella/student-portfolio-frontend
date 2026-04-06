import React, { useEffect, useState } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell,
} from "recharts";
import { useNavigate } from "react-router-dom";
import "./Progress.css";

const COLORS = ["#8b5cf6", "#6366f1", "#a78bfa", "#c4b5fd"];

const dummyProgressData = [
  { week: "Week 1", progress: 20 },
  { week: "Week 2", progress: 40 },
  { week: "Week 3", progress: 55 },
  { week: "Week 4", progress: 70 },
  { week: "Week 5", progress: 85 },
];

const dummyCourseData = [
  { name: "React", value: 80 },
  { name: "Node.js", value: 60 },
  { name: "MySQL", value: 70 },
  { name: "Spring Boot", value: 50 },
];

function Progress() {
  const navigate = useNavigate();
  const [progressData, setProgressData] = useState(dummyProgressData);
  const [courseData, setCourseData] = useState(dummyCourseData);

  useEffect(() => {
    fetch("http://localhost:8081/api/progress")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.length > 0) {
          setProgressData(data);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="progress-container">
      <header className="progress-header">
        <button
          className="back-btn"
          onClick={() => navigate("/student-dashboard")}
        >
          ⬅ Back
        </button>

        <h1>📊 Learning Progress</h1>
        <p className="subtitle">
          Visualize your weekly improvements and track course completion 🚀
        </p>
      </header>

      <div className="progress-summary">
        <h2>
          ✅ You've completed{" "}
          <span className="highlight">
            {courseData.length > 0
              ? Math.round(
                  courseData.reduce((acc, c) => acc + c.value, 0) /
                    courseData.length
                )
              : 0}
            %
          </span>{" "}
          of your assignments
        </h2>
        <p>Keep going! Consistency builds mastery. 🌟</p>
      </div>

      <div className="charts-container">
        <div className="chart-card">
          <h2>📈 Weekly Learning Progress</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="progress"
                stroke="#8b5cf6"
                strokeWidth={3}
                dot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h2>🥧 Course-wise Assignment Progress</h2>
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={courseData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={100}
                paddingAngle={4}
                label={({ value }) => `${value}%`}
              >
                {courseData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="motivation-box">
        <h3>💡 Tip of the Day</h3>
        <p>
          "Small progress each day adds up to big results. Stay consistent,
          stay focused, and success will follow."
        </p>
      </div>
    </div>
  );
}

export default Progress;