import express from "express";
import WeeklyChallenge from "../models/weeklyChallenge.js";

const router = express.Router();

// GET all weekly challenges for a user
router.get("/:userId", async (req, res) => {
  try {
    const challenges = await WeeklyChallenge.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.json(challenges);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new weekly challenge
router.post("/", async (req, res) => {
  try {
    const { userId, title, category, status } = req.body;
    if (!userId || !title || !category) return res.status(400).json({ error: "Missing required fields" });

    const newChallenge = new WeeklyChallenge({ userId, title, category, status: status || "In Progress" });
    await newChallenge.save();
    res.json(newChallenge);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE a challenge
router.delete("/:id", async (req, res) => {
  try {
    await WeeklyChallenge.findByIdAndDelete(req.params.id);
    res.json({ message: "Weekly challenge deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
