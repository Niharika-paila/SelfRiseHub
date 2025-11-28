import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AuthPage from "./components/Auth";
import DailyChallenges from "./components/DailyChallenges";
import WeeklyChallenges from "./components/WeeklyChallenges";
import Calendar from "./components/Calendar";
import GoalPot from "./components/GoalPot";
import PuzzlesPage from "./components/PuzzlesPage";
import Dashboard from "./components/Dashboard"; // <-- Import Dashboard

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AuthPage />} />
        <Route path="/daily-challenges" element={<DailyChallenges />} />
        <Route path="/weekly" element={<WeeklyChallenges />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/goal-pot" element={<GoalPot />} />
        <Route path="/puzzles" element={<PuzzlesPage />} />
        <Route path="/dashboard" element={<Dashboard />} /> {/* Add Dashboard route */}
      </Routes>
    </Router>
  );
}

export default App;
