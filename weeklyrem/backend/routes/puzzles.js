import express from "express";
import Puzzle from "../models/Puzzle.js";
import UserPuzzle from "../models/UserPuzzle.js";

const router = express.Router();

// GET daily puzzle for user
router.get("/daily/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let userDaily = await UserPuzzle.findOne({ userId, date: today, type: "daily" }).populate("puzzleId");
    if (userDaily) return res.json(userDaily.puzzleId);

    const puzzle = await Puzzle.aggregate([{ $sample: { size: 1 } }]);
    if (!puzzle || puzzle.length === 0) return res.status(404).json({ error: "No puzzles found" });

    const newUserPuzzle = new UserPuzzle({
      userId,
      puzzleId: puzzle[0]._id,
      date: today,
      type: "daily"
    });
    await newUserPuzzle.save();

    res.json(puzzle[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// GET 3 random puzzles by level (ignore completed for now)
router.get("/random/:level/:userId", async (req, res) => {
  try {
    const { level } = req.params;

    const puzzles = await Puzzle.aggregate([
      { $match: { level } },
      { $sample: { size: 3 } }
    ]);

    if (!puzzles || puzzles.length === 0) return res.status(404).json({ error: "No puzzles found" });

    res.json(puzzles);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// POST mark puzzle as completed
router.post("/completed", async (req, res) => {
  try {
    const { userId, puzzleId } = req.body;
    if (!userId || !puzzleId) return res.status(400).json({ error: "Missing fields" });

    const newCompleted = new UserPuzzle({
      userId,
      puzzleId,
      date: new Date(),
      type: "level"
    });
    await newCompleted.save();

    res.json({ msg: "Puzzle marked as completed" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
