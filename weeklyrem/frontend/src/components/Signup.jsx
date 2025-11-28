import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Signup({ toggleForms }) {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/signup", form);
      setMessage(res.data.message || "Signed up successfully!");
      setError("");

      // Auto-login after signup
      localStorage.setItem("userId", res.data.user._id);
      setTimeout(() => navigate("/daily-challenges"), 500);
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
      setMessage("");
    }
  };

  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold text-purple-700 mb-2">Sign Up</h2>
      <p className="text-purple-500 mb-6 text-sm">
        Start growing your consistency today.
      </p>

      {message && <p className="text-green-600 mb-4">{message}</p>}
      {error && <p className="text-red-600 mb-4">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          className="w-full p-3 border rounded-xl border-purple-200 bg-purple-50 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-400"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full p-3 border rounded-xl border-purple-200 bg-purple-50 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-400"
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full p-3 border rounded-xl border-purple-200 bg-purple-50 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-400"
          required
        />
        <button className="w-full py-3 bg-gradient-to-r from-purple-500 to-purple-300 text-white font-bold rounded-xl hover:from-purple-400 hover:to-purple-200 transition">
          Sign Up
        </button>
      </form>

      <p className="text-purple-500 text-sm mt-4">
        Already have an account?{" "}
        <span
          className="font-bold cursor-pointer text-purple-700 hover:underline"
          onClick={toggleForms}
        >
          Login here
        </span>
      </p>
    </div>
  );
}
