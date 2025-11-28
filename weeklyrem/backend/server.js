import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

// Routes
import authRoutes from "./routes/auth.js";
import weeklyChallengeRoutes from "./routes/weeklyChallenges.js";
import goalRoutes from "./routes/goal.js";
import puzzleRoutes from "./routes/puzzles.js"; // <-- puzzles route
import dashboardRoutes from "./routes/dashboard.js"; // <-- new dashboard route

// Models
import Challenge from "./models/Challenge.js";
import UserStreak from "./models/UserStreak.js";
import Event from "./models/Event.js";

dotenv.config();
const app = express();

// Middleware
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());

// ---------------- Auth ----------------
app.use("/api/auth", authRoutes);

// ---------------- Daily Challenges ----------------
app.get("/api/challenges/:userId", async (req, res) => {
  try {
    const challenges = await Challenge.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.json(challenges);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/challenges", async (req, res) => {
  try {
    const { userId, task, time } = req.body;
    if (!userId || !task || !time) return res.status(400).json({ error: "Missing fields" });

    const challenge = new Challenge({ userId, task, time });
    await challenge.save();
    res.json(challenge);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/challenges/:id", async (req, res) => {
  try {
    await Challenge.findByIdAndDelete(req.params.id);
    res.json({ msg: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Streak update
app.post("/api/challenges/streak", async (req, res) => {
  try {
    const { userId, streak, stepsCompleted } = req.body;
    if (!userId) return res.status(400).json({ error: "Missing userId" });

    const updated = await UserStreak.findOneAndUpdate(
      { userId },
      { streak, stepsCompleted, updated: new Date() },
      { upsert: true, new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/challenges/streak/:userId", async (req, res) => {
  try {
    const streak = await UserStreak.findOne({ userId: req.params.userId });
    res.json(streak || { streak: 0, stepsCompleted: 0 });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------------- Weekly Challenges ----------------
app.use("/api/weeklychallenges", weeklyChallengeRoutes);

// ---------------- Calendar Events ----------------
app.get("/api/events", async (req, res) => {
  try {
    const { userId, date } = req.query; // date = YYYY-MM-DD
    if (!userId || !date) return res.status(400).json({ error: "Missing userId or date" });

    const start = new Date(date);
    start.setHours(0, 0, 0, 0);

    const end = new Date(date);
    end.setHours(23, 59, 59, 999);

    const events = await Event.find({
      userId,
      date: { $gte: start, $lte: end }
    }).sort({ createdAt: -1 });

    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/events", async (req, res) => {
  try {
    const { userId, date, event } = req.body;
    if (!userId || !date || !event) return res.status(400).json({ error: "Missing fields" });

    const newEvent = new Event({ userId, date: new Date(date), event });
    await newEvent.save();
    res.json(newEvent);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/events/:id", async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ msg: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------------- Goal Pot ----------------
app.use("/api/goals", goalRoutes);

// ---------------- Puzzles ----------------
app.use("/api/puzzles", puzzleRoutes);

// ---------------- Dashboard ----------------
app.use("/api/dashboard", dashboardRoutes);

// ---------------- MongoDB Connection ----------------
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err));
