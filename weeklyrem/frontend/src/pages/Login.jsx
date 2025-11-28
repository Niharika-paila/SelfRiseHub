import { useState } from "react";
import { loginUser, signupUser } from "../api/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isSignup, setIsSignup] = useState(false);

  const toggleForms = () => setIsSignup(!isSignup);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser(email, password);
      setMessage(res.data.message);
      localStorage.setItem("token", res.data.token); // if JWT returned
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await signupUser(username, email, password);
      setMessage(res.data.message);
      toggleForms();
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="login-container">
      <h2>Welcome to SelfRiseHub</h2>
      {message && <p className="message">{message}</p>}
      {error && <p className="error-msg">{error}</p>}

      {!isSignup ? (
        <form onSubmit={handleLogin}>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required />
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required />
          <button type="submit">Login</button>
        </form>
      ) : (
        <form onSubmit={handleSignup}>
          <input type="text" value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" required />
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required />
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required />
          <button type="submit">Sign Up</button>
        </form>
      )}

      <p onClick={toggleForms} style={{ cursor: "pointer", color: "blue", marginTop: "10px" }}>
        {!isSignup ? "Don't have an account? Sign up here" : "Already have an account? Login here"}
      </p>
    </div>
  );
}
