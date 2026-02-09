import React, { useState, useEffect } from "react";
import { FaClock } from "react-icons/fa";

function Timer({ setIsOver }) {
  const [leftTime, setLeftTime] = useState(60);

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

  return (
    <div className="max-w-xs mx-auto mt-6 p-4 bg-white shadow-md rounded-lg flex items-center justify-center gap-3 text-blue-600 ">
      <FaClock className="text-blue-500 text-2xl" />
      <h1 className="text-xl font-semibold">
        Time Left: {minutes}:{seconds}
      </h1>
    </div>
  );
}

export default Timer;
