import React, { useEffect, useState } from "react";
import api, { setAuthToken } from "../api";
import { useStore } from "../store";
import { Link, useNavigate } from "react-router-dom";
import LevelProgress from "../components/LevelProgress";
import { xpToLevel } from "../utils/xp";

export default function Dashboard() {
  const user = useStore((s) => s.user);
  const setAuth = useStore((s) => s.setAuth);
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/profile");
        setProfile(res.data.user);
      } catch (e) { 
        console.error("Failed to fetch profile:", e);
        setProfile(null);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  function logout() {
    setAuth(null, null);
    setAuthToken(null);
    navigate('/');
  }

  if (loading) {
    return <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">Loading...</div>;
  }

  const xp = profile?.xp ?? user?.xp ?? 0;
  const { level, progress } = xpToLevel(xp);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-3xl">Dashboard</h1>
        <div className="flex items-center gap-4">
          <nav className="space-x-4">
            <Link to="/workouts" className="underline hover:text-gray-300">Workouts</Link>
            <Link to="/chat" className="underline hover:text-gray-300">Chat</Link>
          </nav>
          <button onClick={logout} className="bg-red-600 px-3 py-1 rounded text-sm hover:bg-red-700 transition">
            Logout
          </button>
        </div>
      </header>

      <section className="bg-gray-800 p-6 rounded mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl">Welcome, {profile?.username || user?.username}</h2>
            <p className="text-gray-400">Level {level} • {xp} XP</p>
          </div>
          <div className="w-1/2">
            <LevelProgress level={level} progress={progress} />
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-lg mb-3">Quick actions</h3>
        <div className="flex gap-3">
          <Link to="/quest" className="bg-purple-600 px-4 py-2 rounded hover:bg-purple-700 transition">
            Daily Quest
          </Link>
          <Link to="/workouts" className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700 transition">
            Log Workout
          </Link>
          <Link to="/chat" className="bg-green-600 px-4 py-2 rounded hover:bg-green-700 transition">
            Chat
          </Link>
        </div>
      </section>
    </div>
  );
}