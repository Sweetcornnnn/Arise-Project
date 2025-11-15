import React, { useEffect, useState } from "react";
import api from "../api";
import { useStore } from "../store";
import { Link } from "react-router-dom";

export default function Workout() {
  const user = useStore((s) => s.user);
  const token = useStore((s) => s.token);
  const setAuth = useStore((s) => s.setAuth);
  
  const [name, setName] = useState("");
  const [sets, setSets] = useState(0);
  const [reps, setReps] = useState(0);
  const [duration, setDuration] = useState(0);
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/workouts");
        setWorkouts(res.data.workouts || []);
      } catch (e) {
        console.error("Failed to fetch workouts:", e);
        setError("Failed to load workouts");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    
    try {
      const res = await api.post("/workouts", { 
        name, 
        sets: Number(sets), 
        reps: Number(reps), 
        duration: Number(duration) 
      });
      setWorkouts((w) => [res.data, ...w]);
      setSuccess("Workout logged");
      setName("");
      setSets(0);
      setReps(0);
      setDuration(0);
      
      try {
        const profileRes = await api.get("/profile");
        setAuth(token, profileRes.data.user);
      } catch (e) {
        console.error("Could not refresh profile:", e);
      }
    } catch (e) {
      console.error(e);
      setError(e?.response?.data?.error || "Failed to log workout");
    }
  }

  if (loading) {
    return <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-3xl">Workouts</h1>
        <nav className="space-x-4">
          <Link to="/home" className="underline hover:text-gray-300">Dashboard</Link>
          <Link to="/chat" className="underline hover:text-gray-300">Chat</Link>
        </nav>
      </header>

      <section className="bg-gray-800 p-6 rounded mb-6">
        <h2 className="text-xl mb-4">Log a workout</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            placeholder="Workout name" 
            className="w-full p-2 rounded bg-gray-700" 
            required 
          />
          <div className="grid grid-cols-3 gap-3">
            <input 
              type="number" 
              value={sets} 
              onChange={(e) => setSets(e.target.value)} 
              placeholder="Sets" 
              className="p-2 rounded bg-gray-700" 
            />
            <input 
              type="number" 
              value={reps} 
              onChange={(e) => setReps(e.target.value)} 
              placeholder="Reps" 
              className="p-2 rounded bg-gray-700" 
            />
            <input 
              type="number" 
              value={duration} 
              onChange={(e) => setDuration(e.target.value)} 
              placeholder="Duration (min)" 
              className="p-2 rounded bg-gray-700" 
            />
          </div>
          {error && <p className="text-red-400">{error}</p>}
          {success && <p className="text-green-400">{success}</p>}
          <button type="submit" className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700 transition">
            Log
          </button>
        </form>
      </section>

      <section>
        <h3 className="text-lg mb-3">Recent workouts</h3>
        <div className="space-y-2">
          {workouts.length === 0 && <p className="text-gray-400 text-sm">No workouts yet.</p>}
          {workouts.map((w) => (
            <div key={w.id} className="bg-gray-800 p-4 rounded flex justify-between items-start">
              <div>
                <strong>{w.name}</strong>
                <div className="text-sm text-gray-400">
                  Sets: {w.sets} | Reps: {w.reps} | Duration: {w.duration}m
                </div>
              </div>
              <div className="text-xs text-gray-500">
                {new Date(w.createdAt).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}