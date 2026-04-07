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
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await fetch("http://localhost:8081/api/manage-projects");
      const text = await res.text();
      console.log("RAW RESPONSE:", text);

      const result = text ? JSON.parse(text) : [];
      console.log("PARSED RESPONSE:", result);

      if (Array.isArray(result)) {
        setProjects(result);
      } else if (result && Array.isArray(result.projects)) {
        setProjects(result.projects);
      } else if (result && Array.isArray(result.data)) {
        setProjects(result.data);
      } else {
        setProjects([]);
      }
    } catch (err) {
      console.error("Error fetching projects:", err);
      setProjects([]);
    }
  };

  const chartData = {
    labels: Array.isArray(projects) ? projects.map((p) => p.title || "Untitled") : [],
    datasets: [
      {
        label: "Project Progress (%)",
        data: Array.isArray(projects) ? projects.map((p) => p.progress || 0) : [],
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
        {Array.isArray(projects) && projects.length > 0 ? (
          <Bar data={chartData} options={options} />
        ) : (
          <p style={{ textAlign: "center" }}>No data available</p>
        )}
      </div>
    </div>
  );
}

export default ProjectTimeline;