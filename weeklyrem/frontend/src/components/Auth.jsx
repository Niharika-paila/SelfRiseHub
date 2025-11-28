import React, { useState } from "react";
import Login from "./Login";
import Signup from "./Signup";

export default function AuthPage() {
  const [isSignup, setIsSignup] = useState(false);

  const toggleForms = () => setIsSignup(!isSignup);

  return (
    <div
      className="h-screen w-screen flex items-center justify-center bg-cover bg-center relative"
      style={{ backgroundImage: `url("/k.jpg")` }}
    >
      {/* Optional dark overlay for readability */}
      <div className="absolute inset-0 bg-black bg-opacity-30"></div>
      <div className="relative z-10 bg-white bg-opacity-80 p-8 rounded-2xl shadow-2xl w-[380px]">
        {isSignup ? (
          <Signup toggleForms={toggleForms} />
        ) : (
          <Login toggleForms={toggleForms} />
        )}
      </div>
    </div>
  );
}
