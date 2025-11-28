import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  event: { type: String, required: true },
  date: { type: String, required: true }, // store as string "YYYY-MM-DD"
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Event", eventSchema);
