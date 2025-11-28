const express = require("express");
const router = express.Router();
const Challenge = require("../models/Challenge");
const UserStreak = require("../models/UserStreak");

// Get all challenges for a user
router.get("/:userId", async (req, res) => {
  try {
    const challenges = await Challenge.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.json(challenges);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add new challenge
router.post("/", async (req, res) => {
  try {
    const { userId, task, time } = req.body;
    const challenge = new Challenge({ userId, task, time });
    await challenge.save();
    res.json(challenge);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete challenge
router.delete("/:id", async (req, res) => {
  try {
    await Challenge.findByIdAndDelete(req.params.id);
    res.json({ msg: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update streak
router.post("/streak", async (req, res) => {
  try {
    const { userId, streak, stepsCompleted } = req.body;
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

// Get streak
router.get("/streak/:userId", async (req, res) => {
  try {
    const streak = await UserStreak.findOne({ userId: req.params.userId });
    res.json(streak || { streak: 0, stepsCompleted: 0 });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
