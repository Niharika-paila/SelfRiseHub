import mongoose from "mongoose";

const challengeSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  task: { type: String, required: true },
  time: { type: String, required: true },
}, { timestamps: true });

export default mongoose.model("Challenge", challengeSchema);
