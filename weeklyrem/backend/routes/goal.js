import express from "express";
import Goal from "../models/Goal.js"; // Create a Goal model

const router = express.Router();

// Get all goals for a user
router.get("/", async (req, res) => {
  try {
    const { userId } = req.query;
    if (!userId) return res.status(400).json({ error: "Missing userId" });

    const goals = await Goal.find({ userId }).sort({ createdAt: -1 });
    res.json(goals);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a new goal
router.post("/", async (req, res) => {
  try {
    const { userId, title, description } = req.body;
    if (!userId || !title) return res.status(400).json({ error: "Missing fields" });

    const newGoal = new Goal({ userId, title, description, completed: false });
    await newGoal.save();
    res.json(newGoal);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update goal (mark completed)
router.put("/:id", async (req, res) => {
  try {
    const goal = await Goal.findById(req.params.id);
    if (!goal) return res.status(404).json({ error: "Goal not found" });

    goal.completed = req.body.completed;
    await goal.save();
    res.json(goal);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a goal
router.delete("/:id", async (req, res) => {
  try {
    await Goal.findByIdAndDelete(req.params.id);
    res.json({ message: "Goal deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
