import React from "react";
import { FaTrophy } from "react-icons/fa";

const Result = ({ score }) => {
  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-white shadow-lg rounded-xl text-center">
      
      {/* Trophy Icon */}
      <FaTrophy className="mx-auto text-yellow-500 text-6xl mb-4" />

      {/* Title */}
      <h2 className="text-3xl font-bold mb-2">Quiz Completed!</h2>

      {/* Score */}
      <p className="text-xl text-gray-700">
        Your score is: <span className="font-semibold text-blue-600">{score}</span>
      </p>
      
    </div>
  );
};

export default Result;
