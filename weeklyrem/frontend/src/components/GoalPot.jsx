import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:5000/api/goals";

const GoalPot = () => {
  const navigate = useNavigate();
  const [goals, setGoals] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const userId = localStorage.getItem("userId") || "testUser";

  const fetchGoals = async () => {
    try {
      const res = await axios.get(`${API_URL}?userId=${userId}`);
      setGoals(res.data);
    } catch (err) {
      console.error("Error fetching goals:", err);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const handleAddGoal = async () => {
    if (!title.trim()) return alert("Please enter a goal title");
    try {
      await axios.post(API_URL, { userId, title, description });
      setTitle("");
      setDescription("");
      fetchGoals();
    } catch (err) {
      console.error("Error adding goal:", err);
    }
  };

  const handleToggleCompleted = async (goalId, completed) => {
    try {
      await axios.put(`${API_URL}/${goalId}`, { completed: !completed });
      fetchGoals();
    } catch (err) {
      console.error("Error updating goal:", err);
    }
  };

  const handleDeleteGoal = async (goalId) => {
    try {
      await axios.delete(`${API_URL}/${goalId}`);
      fetchGoals();
    } catch (err) {
      console.error("Error deleting goal:", err);
    }
  };

  return (
    <div style={{ width: "100vw", height: "100vh", display: "flex", flexDirection: "column", background: "#f3f0ff" }}>
      {/* Navbar */}
      <div style={{ width: "100%", padding: "15px 40px", background: "#834aca", color: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "3px solid #ba88f9" }}>
        <div style={{ fontWeight: "bold", fontSize: 20 }}>SelfRiseHub</div>
        <div style={{ display: "flex", gap: 20 }}>
          <span style={{ cursor: "pointer" }} onClick={() => navigate("/")}>Home</span>
          <span style={{ cursor: "pointer" }} onClick={() => navigate("/about")}>About</span>
          <span style={{ cursor: "pointer" }} onClick={() => navigate("/logout")}>Logout</span>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: 30, overflowY: "auto" }}>
        <h2 style={{ color: "#834aca", fontWeight: 700, marginBottom: 20, textAlign: "center" }}>Goal Pot</h2>

        {/* Add Goal */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
          <input
            type="text"
            value={title}
            placeholder="Goal Title"
            onChange={(e) => setTitle(e.target.value)}
            style={inputStyle}
          />

          {/* Option 1: Fixed small height */}
          <textarea
            value={description}
            placeholder="Goal Description (optional)"
            onChange={(e) => setDescription(e.target.value)}
            style={{ ...inputStyle, height: 50 }}
          />

          {/* Option 2: Auto-expanding with typing */}
          {/*
          <textarea
            value={description}
            placeholder="Goal Description (optional)"
            onChange={(e) => setDescription(e.target.value)}
            style={{ ...inputStyle, resize: "vertical" }}
            rows={2}
          />
          */}

          <button onClick={handleAddGoal} style={buttonStyle}>Add Goal</button>
        </div>

        {/* Goals List */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {goals.length === 0 && <div style={{ color: "#aaa", textAlign: "center" }}>No goals added yet.</div>}
          {goals.map((goal) => (
            <div
              key={goal._id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: goal.completed ? "#d3fcd3" : "#f0e7fc",
                padding: 12,
                borderRadius: 12,
                cursor: "pointer"
              }}
            >
              <div onClick={() => handleToggleCompleted(goal._id, goal.completed)}>
                <strong>{goal.title}</strong>
                {goal.description && <div style={{ fontSize: 13 }}>{goal.description}</div>}
              </div>
              <button onClick={() => handleDeleteGoal(goal._id)} style={deleteButtonStyle}>Delete</button>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 30 }}>
          <button onClick={() => navigate("/calendar")} style={navButtonStyle}>← Calendar</button>
          <button onClick={() => navigate("/puzzles")} style={navButtonStyle}>Puzzles →</button>
        </div>
      </div>
    </div>
  );
};

// Styles
const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: 10,
  border: "1.5px solid #ba88f9",
  outline: "none",
  fontSize: 15,
};

const buttonStyle = {
  width: "100%",
  padding: "10px 0",
  borderRadius: 12,
  border: "none",
  background: "#ba88f9",
  color: "#fff",
  fontWeight: 600,
  cursor: "pointer",
};

const deleteButtonStyle = {
  border: "none",
  background: "#ff6b6b",
  color: "#fff",
  padding: "6px 12px",
  borderRadius: 8,
  cursor: "pointer",
  fontWeight: 600,
};

const navButtonStyle = {
  background: "#8e44ad",
  color: "#fff",
  border: "none",
  borderRadius: 12,
  padding: "8px 20px",
  cursor: "pointer",
  fontWeight: 600,
};

export default GoalPot;
