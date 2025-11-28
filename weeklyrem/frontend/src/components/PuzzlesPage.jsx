import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import PuzzleLevel from "./PuzzleLevel"; // make sure this file exists

const API_URL = "http://localhost:5000/api/puzzles";

const PuzzlesPage = () => {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId") || "testUser";

  const [dailyPuzzle, setDailyPuzzle] = useState(null);
  const [activeLevel, setActiveLevel] = useState(""); // selected level

  // Fetch daily puzzle
  useEffect(() => {
    const fetchDaily = async () => {
      try {
        const res = await axios.get(`${API_URL}/daily/${userId}`);
        setDailyPuzzle(res.data);
      } catch (err) {
        console.error("Error fetching daily puzzle:", err);
      }
    };
    fetchDaily();
  }, [userId]);

  // Submit daily puzzle
  const submitPuzzle = async (puzzleId) => {
    try {
      await axios.post(`${API_URL}/completed`, { userId, puzzleId });
      alert("Puzzle submitted!");
      setDailyPuzzle(null);
    } catch (err) {
      console.error("Error submitting puzzle:", err);
    }
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "#f3f0ff",
      }}
    >
      {/* Top Navbar */}
      <div
        style={{
          width: "100%",
          padding: "15px 40px",
          background: "#834aca",
          color: "#fff",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "3px solid #ba88f9",
        }}
      >
        <div style={{ fontWeight: "bold", fontSize: 20 }}>SelfRiseHub</div>
        <div style={{ display: "flex", gap: 20 }}>
          <span style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
            Home
          </span>
          <span style={{ cursor: "pointer" }} onClick={() => navigate("/about")}>
            About
          </span>
          <span style={{ cursor: "pointer" }} onClick={() => navigate("/logout")}>
            Logout
          </span>
        </div>
      </div>

      {/* Main Layout */}
      <div style={{ flex: 1, display: "flex" }}>
        {/* Sidebar */}
        <div
          style={{
            width: "220px",
            background: "#e6dbff",
            padding: 20,
            display: "flex",
            flexDirection: "column",
            gap: 15,
          }}
        >
          <span style={sideLink} onClick={() => setActiveLevel("")}>
            Daily Challenge
          </span>
          {["low", "medium", "hard"].map((level) => (
            <span key={level} style={sideLink} onClick={() => setActiveLevel(level)}>
              {level.charAt(0).toUpperCase() + level.slice(1)}
            </span>
          ))}
        </div>

        {/* Content Area */}
        <div style={{ flex: 1, padding: 30, overflowY: "auto" }}>
          {/* Navigation Buttons */}
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 15, marginBottom: 20 }}>
            <button style={navBtn} onClick={() => navigate("/goalpot")}>
              Prev Goal Pot
            </button>
            <button style={navBtn} onClick={() => navigate("/dashboard")}>
              Dashboard
            </button>
          </div>

          {!activeLevel ? (
            <>
              <h2
                style={{
                  color: "#834aca",
                  fontWeight: 700,
                  marginBottom: 20,
                  textAlign: "center",
                }}
              >
                Daily Puzzle
              </h2>

              {dailyPuzzle ? (
                <div
                  style={{
                    background: "#fff",
                    padding: 20,
                    borderRadius: 12,
                    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                  }}
                >
                  <h3 style={{ color: "#333" }}>{dailyPuzzle.text}</h3> {/* darker text */}
                  <details style={{ marginTop: 15, cursor: "pointer" }}>
                    <summary style={{ color: "#834aca", fontWeight: 600 }}>Show Answer</summary>
                    <p>{dailyPuzzle.answer}</p>
                  </details>
                  <button
                    onClick={() => submitPuzzle(dailyPuzzle._id)}
                    style={{ ...submitBtn, marginTop: 15, width: "40%" }}
                  >
                    Submit
                  </button>
                </div>
              ) : (
                <div style={{ textAlign: "center", color: "#555" }}>No puzzle available today</div>
              )}
            </>
          ) : (
            <PuzzleLevel level={activeLevel} userId={userId} />
          )}
        </div>
      </div>
    </div>
  );
};

// Sidebar link style
const sideLink = {
  cursor: "pointer",
  fontWeight: 600,
  padding: "8px 12px",
  borderRadius: 8,
  background: "#d5c3f7",
};

// Submit button style
const submitBtn = {
  background: "#834aca",
  color: "#fff",
  border: "none",
  borderRadius: 8,
  padding: "6px 12px",
  cursor: "pointer",
  fontWeight: 600,
  fontSize: 14,
};

// Navigation button style
const navBtn = {
  background: "#5c2ebc",
  color: "#fff",
  border: "none",
  borderRadius: 6,
  padding: "6px 12px",
  cursor: "pointer",
  fontWeight: 600,
  fontSize: 14,
};

export default PuzzlesPage;
