import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const suggestions = {
  Physical: ["Walk 5,000 steps"],
  Mental: ["Practice deep breathing for 5 mins"],
  "Skill-building": ["Practice JavaScript"],
  Social: ["Call a friend"],
};

export default function WeeklyChallenges() {
  const [newChallenge, setNewChallenge] = useState("");
  const [category, setCategory] = useState("Physical");
  const [challenges, setChallenges] = useState([]);
  const [streak, setStreak] = useState(0);

  const navigate = useNavigate();
  const userId = "12345"; // replace with actual logged-in user id

  // Fetch weekly challenges from backend
  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/weeklychallenges/${userId}`)
      .then((res) => setChallenges(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Add new challenge
  async function addChallenge() {
    if (!newChallenge.trim()) return;
    const newEntry = { userId, title: newChallenge.trim(), category, status: "In Progress" };

    try {
      const res = await axios.post("http://localhost:5000/api/weeklychallenges", newEntry);
      setChallenges([...challenges, res.data]);
      setNewChallenge("");
    } catch (err) {
      console.error("Error saving challenge:", err);
    }
  }

  // Delete challenge
  async function deleteChallenge(id) {
    try {
      await axios.delete(`http://localhost:5000/api/weeklychallenges/${id}`);
      setChallenges(challenges.filter((c) => c._id !== id));
    } catch (err) {
      console.error("Error deleting challenge:", err);
    }
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", width: "100vw", background: "#f8f8ff" }}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>SelfRiseHub</h2>
        <ul style={styles.sideMenu}>
          <li><Link to="/daily-challenges" style={styles.sideLink}>Daily Challenge</Link></li>
          <li><Link to="/weekly" style={styles.sideLink}>Weekly Challenges</Link></li>
          <li><Link to="/calendar" style={styles.sideLink}>Monthly Calendar</Link></li>
          <li>Goal Pot</li>
          <li>Daily Journal</li>
          <li>Puzzle of the Day</li>
          <li>Progress</li>
        </ul>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: "40px", position: "relative", overflowY: "auto" }}>
        <h2 style={{ fontSize: "2rem", fontWeight: "bold", color: "#8e44ad", marginBottom: "10px" }}>
          Weekly Challenges
        </h2>
        <p style={{ fontStyle: "italic", color: "#008080", marginBottom: "20px" }}>
          “Tiny wins compound into transformation.”
        </p>

        <div style={{ display: "flex", gap: "20px" }}>
          {/* Suggestions */}
          <div style={{ width: "25%" }}>
            <h3 style={styles.sectionTitle}>Suggestions for You</h3>
            {Object.entries(suggestions).map(([cat, items]) => (
              <div key={cat} style={styles.suggestionCard}>
                <p style={{ fontWeight: "bold" }}>{cat}</p>
                <ul style={{ listStyle: "disc", paddingLeft: "16px" }}>
                  {items.map((item, i) => (<li key={i}>{item}</li>))}
                </ul>
              </div>
            ))}
          </div>

          {/* Add Challenge & Tracker */}
          <div style={{ flex: 1, maxHeight: "500px", overflowY: "auto" }}>
            <div style={{ marginBottom: "20px" }}>
              <h3 style={styles.sectionTitle}>Add Weekly Challenge</h3>
              <input
                type="text"
                placeholder="e.g., Read 20 pages"
                value={newChallenge}
                onChange={(e) => setNewChallenge(e.target.value)}
                style={styles.input}
              />
              <select value={category} onChange={(e) => setCategory(e.target.value)} style={styles.input}>
                {Object.keys(suggestions).map((cat) => (<option key={cat} value={cat}>{cat}</option>))}
              </select>
              <button onClick={addChallenge} style={styles.addBtn}>Add Challenge</button>
            </div>

            <div>
              <h3 style={styles.sectionTitle}>Your Weekly Tracker</h3>
              {challenges.map(({ _id, title, category, status }) => (
                <div key={_id} style={styles.challengeCard}>
                  <div>
                    <p style={{ fontWeight: "bold" }}>{title}</p>
                    <p style={{ fontSize: "0.85rem", color: "#4b2354" }}>Category: {category}</p>
                  </div>
                  <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <span style={styles.status}>{status}</span>
                    <button onClick={() => deleteChallenge(_id)} style={styles.deleteBtn}>Delete</button>
                  </div>
                </div>
              ))}
              {challenges.length === 0 && <p>No challenges yet</p>}
            </div>

            {/* Navigation Buttons */}
            <div style={{ marginTop: "20px", display: "flex", justifyContent: "space-between" }}>
              <button onClick={() => navigate("/daily-challenges")} style={styles.navBtn}>← Previous</button>
              <button onClick={() => navigate("/calendar")} style={styles.navBtn}>Next →</button>
            </div>
          </div>
        </div>
      </div>

      {/* Streak Box */}
      <div style={styles.streakBox}>
        <h3 style={{ marginBottom: "8px", color: "#8e44ad" }}>Your Streak</h3>
        <h1 style={{ color: "#8e44ad", marginBottom: "8px" }}>{streak}</h1>
        <img src="plant.png" alt="Plant Growth" style={{ width: "80px" }} />
      </div>
    </div>
  );
}

const styles = {
  sidebar: { width: "220px", background: "#a678d1", padding: "20px", color: "#fff", minHeight: "100vh" },
  logo: { fontSize: "25px", marginBottom: "20px", color: "#fff" },
  sideMenu: { listStyle: "none", padding: 0 },
  sideLink: { color: "#fff", textDecoration: "none", fontSize: "16px", display: "block", marginBottom: "12px" },
  suggestionCard: { background: "#e0c3fc", padding: "12px", borderRadius: "8px", marginBottom: "10px" },
  sectionTitle: { fontWeight: "bold", marginBottom: "10px", color: "#333" }, // dark headings
  input: { width: "80%", padding: "10px", borderRadius: "6px", border: "1px solid #c6b8e4", marginBottom: "10px", background: "#fff", color: "#333" },
  addBtn: { width: "80%", padding: "10px", borderRadius: "6px", background: "#8e44ad", color: "#fff", border: "none", fontWeight: "bold", cursor: "pointer" },
  challengeCard: { background: "#e0c3fc", padding: "12px", borderRadius: "8px", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" },
  status: { background: "#c1e1c5", color: "#333", padding: "5px 10px", borderRadius: "6px", fontSize: "0.8rem" },
  deleteBtn: { background: "#c678e3", color: "#fff", border: "none", padding: "5px 10px", borderRadius: "6px", cursor: "pointer" },
  navBtn: { padding: "8px 16px", borderRadius: "6px", border: "none", background: "#8e44ad", color: "#fff", fontWeight: "bold", cursor: "pointer" },
  streakBox: { 
    width: "190px", 
    background: "#fff", 
    border: "2px solid #ba92e3", 
    borderRadius: "13px", 
    margin: "24px 20px", 
    padding: "15px 0", 
    textAlign: "center", 
    boxShadow: "0 2px 8px rgba(102,51,153,0.15)",
    height: "fit-content"
  }
};
