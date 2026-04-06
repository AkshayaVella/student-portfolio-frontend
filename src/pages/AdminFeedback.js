import React, { useState, useEffect } from "react";
import "./AdminFeedback.css";

import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
} from "chart.js";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale
);

function AdminFeedback() {
  const [feedbackList, setFeedbackList] = useState([]);
  const [currentReply, setCurrentReply] = useState("");

  // ✅ FETCH FROM BACKEND
  useEffect(() => {
    fetch("http://localhost:8081/api/feedback")
      .then((res) => res.json())
      .then((data) => setFeedbackList(data))
      .catch((err) => console.error(err));
  }, []);

  // SEND EMAIL (SIMULATION)
  const sendEmail = (email, replyText) => {
    alert(`📩 Email sent to: ${email}\n\nMessage:\n${replyText}`);
  };

  // ✅ HANDLE REPLY (CONNECTED TO BACKEND)
  const handleReply = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:8081/api/feedback/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            reply: currentReply,
          }),
        }
      );

      const updated = await response.json();

      // update UI
      setFeedbackList((prev) =>
        prev.map((fb) => (fb.id === id ? updated : fb))
      );

      sendEmail(updated.email, currentReply);
      setCurrentReply("");

    } catch (err) {
      console.error(err);
      alert("Error updating reply ❌");
    }
  };

  // ANALYTICS
  const pendingCount = feedbackList.filter((f) => f.status === "Pending").length;
  const resolvedCount = feedbackList.filter((f) => f.status === "Resolved").length;

  const pieData = {
    labels: ["Resolved", "Pending"],
    datasets: [
      {
        data: [resolvedCount, pendingCount],
        backgroundColor: ["#00e676", "#ff1744"],
      },
    ],
  };

  const barData = {
    labels: feedbackList.map((fb) => fb.student),
    datasets: [
      {
        label: "Feedback Status",
        data: feedbackList.map((fb) =>
          fb.status === "Resolved" ? 1 : 0
        ),
        backgroundColor: "#42a5f5",
      },
    ],
  };

  return (
    <div className="feedback-wrapper">

      <h1 className="title">📊 Feedback Dashboard</h1>

      <div className="charts-grid">
        <div className="chart-box">
          <Pie data={pieData} />
        </div>

        <div className="chart-box">
          <Bar data={barData} />
        </div>
      </div>

      <h1 className="title">💬 Feedback Messages</h1>

      <div className="feedback-grid">
        {feedbackList.map((fb) => (
          <div className="feedback-card" key={fb.id}>
            <h2>{fb.student}</h2>
            <p>{fb.regNo}</p>
            <p>{fb.message}</p>
            <p>{fb.date}</p>

            <p className={fb.status === "Resolved" ? "resolved" : "pending"}>
              {fb.status}
            </p>

            {fb.reply && <p>Reply: {fb.reply}</p>}

            {!fb.reply && (
              <div>
                <textarea
                  placeholder="Reply..."
                  value={currentReply}
                  onChange={(e) => setCurrentReply(e.target.value)}
                />
                <button onClick={() => handleReply(fb.id)}>
                  Send Reply
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminFeedback;