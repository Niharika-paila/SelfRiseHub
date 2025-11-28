import express from "express";
import UserStreak from "../models/UserStreak.js";
import Challenge from "../models/Challenge.js";
import WeeklyChallenge from "../models/weeklyChallenge.js";
import UserPuzzle from "../models/UserPuzzle.js";

const router = express.Router();

// Get user dashboard stats
router.get("/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const streakData = await UserStreak.findOne({ userId }) || { streak: 0, stepsCompleted: 0 };
    const dailyCompleted = await Challenge.countDocuments({ userId, completed: true });
    const weeklyCompleted = await WeeklyChallenge.countDocuments({ userId, completed: true });
    const puzzlesCompleted = await UserPuzzle.countDocuments({ userId });

    // Compute score points: example 5 XP per daily/weekly challenge + 2 XP per puzzle
    const scorePoints = dailyCompleted * 5 + weeklyCompleted * 5 + puzzlesCompleted * 2;

    res.json({
      streak: streakData.streak,
      stepsCompleted: streakData.stepsCompleted,
      dailyCompleted,
      weeklyCompleted,
      puzzlesCompleted,
      scorePoints,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
