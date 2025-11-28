import mongoose from "mongoose";

const weeklyChallengeSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    title: { type: String, required: true },
    category: { type: String, required: true },
    status: { type: String, default: "In Progress" },
  },
  { timestamps: true }
);

// Prevent OverwriteModelError on hot reload
const WeeklyChallenge = mongoose.models.WeeklyChallenge || mongoose.model("WeeklyChallenge", weeklyChallengeSchema);

export default WeeklyChallenge;
