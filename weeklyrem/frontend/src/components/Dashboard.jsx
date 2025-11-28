import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [user, setUser] = useState({ name: "", avatar: "" });
  const [progress, setProgress] = useState({
    streak: 0,
    puzzlesCompleted: 0,
    challengesCompleted: 0,
    xp: 0
  });
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user")) || { name: "User", _id: null };
    setUser({
      name: storedUser.username || storedUser.name,
      avatar: (storedUser.username || storedUser.name)?.charAt(0).toUpperCase()
    });

    if (storedUser._id) {
      axios
        .get(`http://localhost:5000/api/dashboard/${storedUser._id}`)
        .then(res => {
          if (res.data) setProgress(res.data);
        })
        .catch(err => console.error("Error fetching dashboard:", err));
    }
  }, []);

  return (
    <div style={{ width: "100vw", minHeight: "100vh", background: "linear-gradient(to right, #d1baf9, #a2c2f9)", fontFamily: "Poppins, sans-serif", padding: 20, boxSizing: "border-box" }}>
      {/* Navbar */}
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 20px", background: "#a84af7", color: "#fff", borderRadius: 10 }}>
        <h1 style={{ margin: 0, fontSize: "1.5rem", cursor: "pointer" }} onClick={() => navigate("/daily-challenges")}>
          SelfRiseHub
        </h1>
        <div style={{ display: "flex", gap: 15 }}>
          <span style={{ cursor: "pointer" }} onClick={() => navigate("/daily-challenges")}>Home</span>
          <span style={{ cursor: "pointer" }}>About</span>
          <span style={{ cursor: "pointer" }}>Logout</span>
        </div>
      </nav>

      {/* Dashboard card remains unchanged */}
      <div style={{ background: "#fff", maxWidth: 600, margin: "40px auto", padding: 25, borderRadius: 15, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
        {/* User Info */}
        <div style={{ display: "flex", alignItems: "center", gap: 15, marginBottom: 25 }}>
          <div style={{ width: 70, height: 70, borderRadius: "50%", background: "#a874f9", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.8rem", fontWeight: "bold" }}>{user.avatar}</div>
          <div>
            <h2 style={{ margin: 0, fontSize: "1.4rem", color: "#4b2f7f" }}>{user.name}</h2>
            <p style={{ color: "#9467c1", fontSize: 13, margin: 0 }}>Consistent Learner</p>
          </div>
        </div>

        {/* Overall Progress */}
        <div style={{ marginBottom: 25 }}>
          <p style={{ margin: 0, fontWeight: 600, color: "#581b98" }}>Overall Performance</p>
          <div style={{ width: "100%", height: 8, background: "#eedbff", borderRadius: 10, overflow: "hidden", margin: "8px 0" }}>
            <div style={{ width: `${progress.xp}%`, height: "100%", background: "#a54cf7" }}></div>
          </div>
          <p style={{ margin: 0, fontWeight: 600, color: "#a54cf7" }}>{progress.xp} XP</p>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 15 }}>
          <div style={{ background: "#f5eaff", borderRadius: 10, padding: 15, textAlign: "center" }}>
            <h4 style={{ color: "#7a3df0", margin: 0 }}>Streak</h4>
            <p style={{ margin: 0 }}>{progress.streak} Days</p>
          </div>
          <div style={{ background: "#f5eaff", borderRadius: 10, padding: 15, textAlign: "center" }}>
            <h4 style={{ color: "#7a3df0", margin: 0 }}>Puzzles Completed</h4>
            <p style={{ margin: 0 }}>{progress.puzzlesCompleted}</p>
          </div>
          <div style={{ background: "#f5eaff", borderRadius: 10, padding: 15, textAlign: "center" }}>
            <h4 style={{ color: "#7a3df0", margin: 0 }}>Challenges Completed</h4>
            <p style={{ margin: 0 }}>{progress.challengesCompleted}</p>
          </div>
          <div style={{ background: "#f5eaff", borderRadius: 10, padding: 15, textAlign: "center" }}>
            <h4 style={{ color: "#7a3df0", margin: 0 }}>Score Points</h4>
            <p style={{ margin: 0 }}>{progress.xp} XP</p>
          </div>
        </div>
      </div>
    </div>
  );
}
