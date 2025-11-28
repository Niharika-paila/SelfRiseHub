import mongoose from "mongoose";

const UserPuzzleSchema = new mongoose.Schema({
  userId: { type: String, required: true }, // can be a string if no auth system yet
  puzzleId: { type: mongoose.Schema.Types.ObjectId, ref: "Puzzle", required: true },
  date: { type: Date, default: Date.now },
  type: { type: String, enum: ["daily", "level"], default: "level" } // daily or level puzzle
});

export default mongoose.model("UserPuzzle", UserPuzzleSchema);
