import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const DailyChallenges = () => {
  const userId = "12345"; // Replace with actual logged-in user ID
  const [challenges, setChallenges] = useState([]);
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("");
  const [streak, setStreak] = useState(0);

  // Fetch challenges
  const fetchChallenges = () => {
    axios
      .get(`http://localhost:5000/api/challenges/${userId}`)
      .then((res) => setChallenges(res.data))
      .catch((err) => console.error(err));
  };

  // Fetch streak
  const fetchStreak = () => {
    axios
      .get(`http://localhost:5000/api/challenges/streak/${userId}`)
      .then((res) => setStreak(res.data.streak || 0))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchChallenges();
    fetchStreak();
  }, []);

  // Add challenge
  const addChallenge = () => {
    if (!title || !time) {
      alert("Please enter both challenge and time");
      return;
    }

    axios
      .post("http://localhost:5000/api/challenges", {
        userId,
        task: title,
        time,
      })
      .then((res) => {
        setChallenges((prev) => [res.data, ...prev]);
        setTitle("");
        setTime("");
      })
      .catch((err) => console.error(err));
  };

  // Mark done
  const markDone = (id) => {
    axios
      .put(`http://localhost:5000/api/challenges/${id}`)
      .then(() => {
        setChallenges((prev) =>
          prev.map((ch) => (ch._id === id ? { ...ch, isDone: true } : ch))
        );
        setStreak((prev) => prev + 1);
      })
      .catch((err) => console.error(err));
  };

  // Delete
  const deleteChallenge = (id) => {
    axios
      .delete(`http://localhost:5000/api/challenges/${id}`)
      .then(() => {
        setChallenges((prev) => prev.filter((ch) => ch._id !== id));
      })
      .catch((err) => console.error(err));
  };

  return (
    <div style={styles.layout}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>SelfRiseHub</h2>
        <ul style={styles.sideMenu}>
          <li>
            <Link to="/" style={styles.sideLink}>Daily Challenge</Link>
          </li>
          <li>
            <Link to="/weekly" style={styles.sideLink}>Weekly Challenges</Link>
          </li>
          <li>Monthly Calendar</li>
          <li>Goal Pot</li>
          <li>Daily Journal</li>
          <li>Puzzle of the Day</li>
          <li>Progress</li>
        </ul>
      </div>

      {/* Main Content */}
      <div style={styles.mainContent}>
        {/* Navbar */}
        <div style={styles.navbar}>
          <Link to="/" style={styles.navLink}>Home</Link>
          <Link to="/about" style={styles.navLink}>About</Link>
          <Link to="/logout" style={styles.navLink}>Logout</Link>
        </div>

        {/* Challenge Section */}
        <div style={styles.challengeSection}>
          <h2 style={styles.heading}>Daily Challenge</h2>

          <input
            type="text"
            placeholder="Enter today's challenge"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={styles.input}
          />
          <input
            type="text"
            placeholder="Enter time (e.g., 16:00)"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            style={styles.input}
          />
          <button style={styles.addBtn} onClick={addChallenge}>
            Add Challenge
          </button>

          {challenges.map((challenge) => (
            <div style={styles.card} key={challenge._id}>
              <p style={{ fontWeight: "bold", marginBottom: 0 }}>
                Challenge: <span style={{ fontWeight: "normal" }}>{challenge.task}</span>
              </p>
              <p style={{ fontWeight: "bold" }}>
                Time: <span style={{ fontWeight: 400 }}>{challenge.time}</span>
              </p>
              <button
                style={styles.doneBtn}
                onClick={() => markDone(challenge._id)}
                disabled={challenge.isDone}
              >
                {challenge.isDone ? "✅ Completed" : "Mark Done"}
              </button>
              <button style={styles.deleteBtn} onClick={() => deleteChallenge(challenge._id)}>
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Streak Section */}
      <div style={styles.streakBox}>
        <h3 style={{ marginBottom: "10px", color: "#8e44ad" }}>Your Streak</h3>
        <h1 style={{ color: "#8e44ad" }}>{streak}</h1>
        <img src="plant.png" alt="Plant Growth" style={{ width: "80px" }} />
      </div>
    </div>
  );
};

// ---------------- Styles ----------------
const styles = {
  layout: {
    display: "flex",
    background: "linear-gradient(90deg, #f8f5fc 80%, #e0c3fc 100%)",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
    width: "100vw",
    boxSizing: "border-box"
  },
  sidebar: {
    width: "220px",
    background: "#a678d1",
    padding: "20px",
    color: "#fff",
    minHeight: "100vh"
  },
  logo: {
    fontSize: "25px",
    marginBottom: "20px",
    color: "#fff"
  },
  sideMenu: {
    listStyle: "none",
    padding: 0,
    fontSize: "16px",
    lineHeight: "2.2",
    cursor: "pointer",
  },
  sideLink: {
    color: "#fff",
    textDecoration: "none",
    display: "block",
    marginBottom: "12px",
    fontWeight: "bold"
  },
  mainContent: {
    flex: 1,
    padding: "40px",
    color: "#4b2354",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column"
  },
  navbar: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    background: "#b084e8",
    padding: "10px 22px",
    borderRadius: "6px",
    marginBottom: "25px",
    color: "#fff"
  },
  navLink: {
    color: "#fff",
    textDecoration: "none",
    fontWeight: "bold",
    marginLeft: "22px",
    fontSize: "15px"
  },
  challengeSection: {
    background: "#f8f5fc",
    padding: "28px 30px 30px 30px",
    borderRadius: "14px",
    boxShadow: "0 3px 9px rgba(102,51,153,0.18)",
    maxWidth: "650px",
    margin: "0 auto"
  },
  heading: {
    fontSize: "23px",
    fontWeight: "bold",
    color: "#8e44ad",
    marginBottom: "18px",
    letterSpacing: ".5px"
  },
  input: {
    padding: "13px",
    borderRadius: "8px",
    border: "1.5px solid #c6b8e4",
    marginBottom: "12px",
    width: "100%",
    color: "#4b2354",
    background: "#fff",
    outline: "none",
    fontSize: "15px"
  },
  addBtn: {
    width: "100%",
    background: "#8e44ad",
    color: "#fff",
    padding: "13px",
    borderRadius: "8px",
    border: "none",
    fontWeight: "600",
    cursor: "pointer",
    marginBottom: "20px",
    fontSize: "15px"
  },
  card: {
    background: "#e0c3fc",
    padding: "18px",
    borderRadius: "12px",
    marginBottom: "18px",
    boxShadow: "0 1px 4px rgba(102,51,153,0.11)"
  },
  doneBtn: {
    display: "block",
    width: "100%",
    background: "#8e44ad",
    color: "#fff",
    border: "none",
    padding: "11px",
    borderRadius: "8px",
    marginTop: "9px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "15px"
  },
  deleteBtn: {
    display: "block",
    width: "100%",
    background: "#c1e1c5",
    color: "#333",
    border: "none",
    padding: "10px",
    borderRadius: "8px",
    marginTop: "8px",
    cursor: "pointer",
    fontSize: "15px"
  },
  streakBox: {
    width: "190px",
    background: "#fff",
    border: "2px solid #ba92e3",
    borderRadius: "13px",
    margin: "24px 20px",
    padding: "20px 0",
    textAlign: "center",
    boxShadow: "0 2px 8px rgba(102,51,153,0.15)",
    height: "fit-content",
  }
};

export default DailyChallenges;
