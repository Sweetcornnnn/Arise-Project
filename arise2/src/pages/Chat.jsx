import React, { useEffect, useState, useRef } from "react";
import io from "socket.io-client";
import api from "../api";
import { useStore } from "../store";

const socket = io(import.meta.env.VITE_API_URL || "http://localhost:3001");

export default function Chat() {
  const user = useStore(s => s.user);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const messagesEnd = useRef(null);

  useEffect(() => {
    (async () => {
      const res = await api.get("/messages");
      setMessages(res.data.messages || []);
    })();

    socket.on("new_message", (msg) => {
      setMessages(prev => [...prev, msg]);
    });

    return () => socket.off("new_message");
  }, []);

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function sendMessage() {
    if (!text.trim()) return;
    socket.emit("send_message", { 
      senderId: user?.id, 
      senderName: user?.username, 
      content: text 
    });
    setText("");
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h2 className="text-2xl mb-4">Chat Room</h2>
      
      <div className="bg-gray-800 p-4 rounded h-96 overflow-y-auto mb-4 border border-gray-700">
        {messages.map(msg => (
          <div key={msg.id} className="mb-3">
            <div className="text-sm text-gray-400">
              {msg.senderName || "anon"} · <span className="text-xs text-gray-500">
                {new Date(msg.createdAt).toLocaleTimeString()}
              </span>
            </div>
            <div className="bg-gray-700 p-2 rounded text-sm">{msg.content}</div>
          </div>
        ))}
        <div ref={messagesEnd} />
      </div>

      <div className="flex gap-2">
        <input 
          value={text} 
          onChange={e => setText(e.target.value)} 
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
          className="flex-1 p-2 rounded bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" 
          placeholder="Say something..." 
        />
        <button 
          onClick={sendMessage} 
          className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Send
        </button>
      </div>
    </div>
  );
}