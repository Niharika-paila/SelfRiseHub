import React, { useState, useEffect } from "react";
import axios from "axios";

const PuzzleLevel = ({ level, userId }) => {
  const [puzzles, setPuzzles] = useState([]);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    const fetchPuzzles = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/puzzles/random/${level}/${userId}`);
        setPuzzles(res.data);
      } catch (err) {
        console.error("Error fetching puzzles:", err);
      }
    };
    fetchPuzzles();
  }, [level, userId]);

  const handleChange = (puzzleId, value) => {
    setAnswers(prev => ({ ...prev, [puzzleId]: value }));
  };

  const handleSubmit = async (puzzleId, correctAnswer) => {
    if (answers[puzzleId]?.trim().toLowerCase() === correctAnswer.toLowerCase()) {
      alert("✅ Correct Answer!");
      try {
        await axios.post("http://localhost:5000/api/puzzles/completed", { userId, puzzleId });
      } catch (err) {
        console.error(err);
      }
    } else {
      alert("❌ Wrong Answer! Try again.");
    }
  };

  return (
    <div style={{ width: "100%", minHeight: "100%", padding: "20px" }}>
      <h2 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "15px", color: "#834aca" }}>
        {level.charAt(0).toUpperCase() + level.slice(1)} Level Puzzles
      </h2>

      {puzzles.length === 0 ? (
        <p style={{ color: "#555" }}>No puzzles available for this level.</p>
      ) : (
        puzzles.map(puzzle => (
          <div key={puzzle._id} style={{
            background: "#fff",
            padding: "15px",
            borderRadius: "10px",
            marginBottom: "15px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
          }}>
            <p style={{ fontSize: "16px", fontWeight: "500", color: "#333" }}>{puzzle.text}</p> {/* Question color */}

            <input
              type="text"
              placeholder="Enter your answer"
              value={answers[puzzle._id] || ""}
              onChange={(e) => handleChange(puzzle._id, e.target.value)}
              style={{
                width: "50%",  // reduced width
                marginTop: "10px",
                padding: "8px",
                border: "1px solid #ccc",
                borderRadius: "6px",
              }}
            />

            <button
              onClick={() => handleSubmit(puzzle._id, puzzle.answer)}
              style={{
                marginTop: "10px",
                background: "#834aca",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                padding: "8px 12px",
                cursor: "pointer",
              }}
            >
              Submit
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default PuzzleLevel;
