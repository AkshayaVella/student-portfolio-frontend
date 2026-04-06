import React, { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import "./ProjectTimeline.css";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

function ProjectTimeline() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8081/api/manage-projects")
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch((err) => console.error(err));
  }, []);

  const data = {
    labels: projects.map((p) => p.title),
    datasets: [
      {
        label: "Project Progress (%)",
        data: projects.map((p) => p.progress),
        backgroundColor: [
          "#a78bfa",
          "#8b5cf6",
          "#c084fc",
          "#7c3aed",
          "#d8b4fe",
        ],
      },
    ],
  };

  const options = {
    responsive: true,
    indexAxis: "y",
    scales: {
      x: { beginAtZero: true },
    },
  };

  return (
    <div className="timeline-wrapper">
      <h1 className="title">📅 Project Timeline</h1>

      <div className="chart-box">
        {projects.length > 0 ? (
          <Bar data={data} options={options} />
        ) : (
          <p style={{ textAlign: "center" }}>No data available</p>
        )}
      </div>
    </div>
  );
}

export default ProjectTimeline;