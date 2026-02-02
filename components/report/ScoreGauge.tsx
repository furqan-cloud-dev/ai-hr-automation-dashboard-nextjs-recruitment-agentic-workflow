"use client";

import { motion } from "framer-motion";

export function ScoreGauge({ score }: { score: number }) {
  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;

  const color =
    score >= 80 ? "#22c55e" : score >= 60 ? "#facc15" : "#ef4444";

  return (
    <div className="relative w-full aspect-square flex items-center justify-center">
      <svg viewBox="0 0 220 220" className="w-full h-full -rotate-90">
        <circle
          cx="110"
          cy="110"
          r={radius}
          stroke="#e5e7eb"
          strokeWidth="14"
          fill="none"
        />

        <motion.circle
          cx="110"
          cy="110"
          r={radius}
          stroke={color}
          strokeWidth="14"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference - progress }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          strokeLinecap="round"
        />
      </svg>

      {/* Center Text */}
      <div className="absolute text-center">
        <p className="text-5xl font-bold">{score}</p>
        <p className="text-sm opacity-70">Match Score</p>
      </div>
    </div>
  );
}
