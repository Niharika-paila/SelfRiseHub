import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login({ toggleForms }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );

      setMessage(res.data.message || "Logged in successfully!");
      setError("");

      const user = res.data.user;

      // Save _id and username separately to localStorage
      localStorage.setItem(
        "user",
        JSON.stringify({
          _id: user._id,
          username: user.username
        })
      );
      localStorage.setItem("userId", user._id);

      // Redirect to dashboard
      setTimeout(() => navigate("/dashboard"), 500);
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
      setMessage("");
    }
  };

  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold text-purple-700 mb-2">Login</h2>
      <p className="text-purple-500 mb-6 text-sm">
        Grow your consistency. Grow your challenges.
      </p>

      {message && <p className="text-green-600 mb-4">{message}</p>}
      {error && <p className="text-red-600 mb-4">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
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
          Login
        </button>
      </form>

      <p className="text-purple-500 text-sm mt-4">
        Don&apos;t have an account?{" "}
        <span
          className="font-bold cursor-pointer text-purple-700 hover:underline"
          onClick={toggleForms}
        >
          Sign up here
        </span>
      </p>
    </div>
  );
}
