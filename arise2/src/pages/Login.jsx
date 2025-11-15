import React, { useState } from "react";
import api, { setAuthToken } from "../api";
import { useNavigate, Link } from "react-router-dom";
import { useStore } from "../store";

export default function Login() {
  const navigate = useNavigate();
  const setAuth = useStore((s) => s.setAuth);

  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    setError("");
    
    try {
      const res = await api.post("/login", { username, password });
      const { token, user } = res.data;
  setAuth(token, user);
  setAuthToken(token);
  // after login show today's quest first
  navigate("/quest");
    } catch (err) {
      setError(err?.response?.data?.error || "Login failed. Please check your credentials.");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <form onSubmit={submit} className="bg-gray-800 p-8 rounded-lg w-96">
        <h2 className="text-2xl mb-4">Login</h2>
        <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" className="w-full p-2 mb-2 rounded bg-gray-700" required />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full p-2 mb-4 rounded bg-gray-700" required />
        {error && <p style={{color: 'red', marginBottom: '10px'}}>{error}</p>}
        <button className="w-full bg-blue-500 p-2 rounded">Login</button>
        <div className="mt-3 text-sm">
          <p>Don't have an account? <Link to="/register" className="underline">Register here</Link></p>
        </div>
      </form>
    </div>
  );
}