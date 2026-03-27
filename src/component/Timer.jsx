import React, { useState, useEffect } from "react";
import { FaClock, FaFire } from "react-icons/fa";

function Timer({ setIsOver }) {
  const [leftTime, setLeftTime] = useState(60 * 5); // 5 Minutes for the quiz

  // Countdown logic
  useEffect(() => {
    const intervalId = setInterval(() => {
      setLeftTime((prev) => {
        if (prev <= 1) {
          clearInterval(intervalId);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  // When time is 0
  useEffect(() => {
    if (leftTime === 0) {
      setIsOver(true);
    }
  }, [leftTime, setIsOver]);

  const minutes = String(Math.floor(leftTime / 60)).padStart(2, "0");
  const seconds = String(Math.floor(leftTime % 60)).padStart(2, "0");

  const isWarning = leftTime < 60; // Less than 1 minute warning state

  return (
    <div className={`mx-auto px-6 py-3 rounded-2xl flex items-center justify-center gap-4 backdrop-blur-md border-2 transition-all duration-500 ${
      isWarning 
        ? "bg-rose-950/40 border-rose-500/50 text-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.3)] animate-pulse" 
        : "bg-slate-900/60 border-cyan-500/30 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.15)]"
    }`}>
      {isWarning ? <FaFire className="text-2xl" /> : <FaClock className="text-2xl" />}
      <div className="flex flex-col items-center">
        <span className="text-[10px] uppercase font-bold tracking-[0.2em] mb-[-4px] opacity-70">Time Remaining</span>
        <h1 className="text-3xl font-black tracking-wider font-mono">
          {minutes}:{seconds}
        </h1>
      </div>
    </div>
  );
}

export default Timer;
