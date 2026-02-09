import React, { useState } from "react";
import { FaQuestionCircle, FaCheckCircle } from "react-icons/fa";
import questions from "./qouestions.json";

function Questions({ setIsOver, setScore }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleOptionClick = (selectedOption) => {
    // Original logic untouched
    if (selectedOption === questions[currentIndex].answer) {
      setScore((prev) => prev + 1);
    }
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsOver(true);
    }
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6  shadow-lg rounded-xl bg-white ">
      
      {/* Question */}
      <h2 className="flex items-center gap-3 text-3xl font-semibold mb-6 text-blue-600 ">
        <FaQuestionCircle className="text-blue-500 text-3xl" />
        {questions[currentIndex].question}
      </h2>

      {/* Options */}
      <div className="flex flex-col gap-4">
        {questions[currentIndex].options.map((option) => (
          <button
            key={option}
            onClick={() => handleOptionClick(option)}
            className="flex items-center gap-3 p-4 border rounded-lg
                       hover:bg-blue-50 hover:border-blue-400
                       transition-all duration-200 text-left"
          >
            <FaCheckCircle className="text-gray-400" />
            <span className="text-lg">{option}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default Questions;
