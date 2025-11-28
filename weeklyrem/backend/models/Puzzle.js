import mongoose from "mongoose";

const PuzzleSchema = new mongoose.Schema({
  text: { type: String, required: true },
  level: { type: String, enum: ["low", "medium", "hard"], required: true },
  answer: { type: String, required: true }, // <-- add this
  dateAdded: { type: Date, default: Date.now }
});

export default mongoose.model("Puzzle", PuzzleSchema);
