import mongoose from "mongoose";

const userStreakSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  streak: { type: Number, default: 0 },
  stepsCompleted: { type: Number, default: 0 },
  updated: { type: Date, default: Date.now },
});

export default mongoose.model("UserStreak", userStreakSchema);
