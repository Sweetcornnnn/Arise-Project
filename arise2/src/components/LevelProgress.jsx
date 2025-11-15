import React from 'react';
import { motion } from 'framer-motion';

export default function LevelProgress({ progress = 0, level = 1 }) {
  const pct = Math.min(1, Math.max(0, progress));
  
  return (
    <div>
      <div className="flex justify-between mb-2 text-sm">
        <div>Level {level}</div>
        <div>{Math.round(pct * 100)}%</div>
      </div>
      <div className="h-3 rounded-full bg-gray-800 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct * 100}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-red-500"
        />
      </div>
    </div>
  );
}
