import mongoose from "mongoose";
import dotenv from "dotenv";
import fs from "fs";
import Puzzle from "./models/Puzzle.js";

dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

async function seed() {
  try {
    // Read puzzles from file
    const data = fs.readFileSync("./puzzles.json", "utf-8");
    const puzzles = JSON.parse(data);

    // Clear existing puzzles (optional)
    await Puzzle.deleteMany({});

    // Insert all puzzles
    await Puzzle.insertMany(puzzles);

    console.log(`✅ ${puzzles.length} puzzles added to the database!`);
    mongoose.disconnect();
  } catch (err) {
    console.error("❌ Error seeding puzzles:", err);
    mongoose.disconnect();
  }
}

seed();
