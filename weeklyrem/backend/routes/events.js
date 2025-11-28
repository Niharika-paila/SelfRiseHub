import express from "express";
import Event from "../models/Event.js";

const router = express.Router();

// Get events for a specific date
router.get("/", async (req, res) => {
  try {
    const { userId, date } = req.query;
    if (!userId || !date)
      return res.status(400).json({ error: "Missing userId or date" });

    // Parse date in UTC to avoid timezone issues
    const start = new Date(`${date}T00:00:00.000Z`);
    const end = new Date(`${date}T23:59:59.999Z`);

    const events = await Event.find({
      userId,
      date: { $gte: start, $lte: end },
    }).sort({ createdAt: -1 });

    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add new event
router.post("/", async (req, res) => {
  try {
    const { userId, date, event } = req.body;
    if (!userId || !date || !event) {
      return res.status(400).json({ error: "Missing fields" });
    }

    // Store date normalized in UTC
    const eventDate = new Date(`${date}T12:00:00.000Z`);

    const newEvent = new Event({
      userId,
      event,
      date: eventDate,
    });

    await newEvent.save();
    res.json(newEvent);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete event
router.delete("/:id", async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ message: "Event deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
