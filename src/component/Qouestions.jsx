import React, { useState } from "react";
import { FaQuestionCircle, FaCheckCircle, FaArrowRight, FaArrowLeft, FaFlagCheckered } from "react-icons/fa";
import questions from "./qouestions.json";

function Questions({ setIsOver, selectedAnswers, setSelectedAnswers }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleOptionClick = (option) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [currentIndex]: option
    }));
  };

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  // Make progress bar fill fully when the last question is reached natively
  const progressPercentage = ((currentIndex + 1) / totalQuestions) * 100;

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleFinish = () => {
    setIsOver(true);
  };

  const isCurrentAnswered = selectedAnswers[currentIndex] !== undefined;

  return (
    <div className="w-full glass-panel p-8 md:p-12 rounded-3xl shadow-2xl border border-slate-800 relative overflow-hidden">
      {/* Decorative gradient blur */}
      <div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-indigo-500 rounded-full blur-[80px] opacity-20 pointer-events-none"></div>
      
      {/* Progress Bar Header */}
      <div className="mb-10 relative z-10">
        <div className="flex justify-between items-end mb-3">
          <span className="text-slate-400 text-sm font-semibold uppercase tracking-wider">
            Question <span className="text-white">{currentIndex + 1}</span> of {totalQuestions}
          </span>
          <span className="text-cyan-400 text-sm font-bold">
            {Math.round(progressPercentage)}%
          </span>
        </div>
        <div className="w-full bg-slate-900 rounded-full h-2.5 overflow-hidden border border-slate-800/50 shadow-inner">
          <div 
            className="bg-gradient-to-r from-indigo-500 to-cyan-400 h-2.5 rounded-full transition-all duration-500 ease-out shadow-[0_0_10px_rgba(34,211,238,0.5)]"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Question */}
      <div className="mb-10 relative z-10">
        <h2 className="flex items-start gap-4 text-2xl md:text-3xl font-semibold text-white leading-snug">
          <FaQuestionCircle className="text-indigo-400 mt-1.5 shrink-0 text-3xl" />
          <span>{currentQuestion.question}</span>
        </h2>
      </div>

      {/* Options */}
      <div className="flex flex-col gap-4 mb-12 relative z-10">
        {currentQuestion.options.map((option) => {
          const isSelected = selectedAnswers[currentIndex] === option;
          return (
            <button
              key={option}
              onClick={() => handleOptionClick(option)}
              className={`flex items-center gap-4 p-5 rounded-2xl border-2 text-left transition-all duration-300 group ${
                isSelected 
                  ? "bg-indigo-500/10 border-indigo-400 text-white shadow-[0_0_20px_rgba(99,102,241,0.15)]" 
                  : "bg-slate-900/50 border-slate-800 hover:bg-slate-800 hover:border-slate-600 text-slate-300"
              }`}
            >
              <div className={`w-7 h-7 rounded-full border-2 flex flex-col items-center justify-center shrink-0 transition-colors ${
                isSelected ? "border-indigo-400 bg-indigo-500 text-white" : "border-slate-600 group-hover:border-slate-400"
              }`}>
                {isSelected && <FaCheckCircle className="text-sm" />}
              </div>
              <span className="text-lg md:text-xl font-medium">{option}</span>
            </button>
          );
        })}
      </div>

      {/* Controls */}
      <div className="flex justify-between items-center pt-8 border-t border-slate-800 relative z-10">
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className={`flex items-center gap-3 px-6 py-3.5 rounded-xl font-semibold transition-all duration-300 ${
            currentIndex === 0 
              ? "opacity-40 cursor-not-allowed bg-slate-900/50 text-slate-500 border border-slate-800" 
              : "bg-slate-800/80 text-white border border-slate-700 hover:bg-slate-700 hover:border-slate-500 shadow-md"
          }`}
        >
          <FaArrowLeft /> Previous
        </button>

        {currentIndex === totalQuestions - 1 ? (
          <button
            onClick={handleFinish}
            disabled={!isCurrentAnswered}
            className={`flex items-center gap-3 px-8 py-3.5 font-bold rounded-xl transition-all duration-300 ${
              !isCurrentAnswered
                ? "bg-slate-900/50 text-slate-500 border border-slate-800 cursor-not-allowed"
                : "bg-gradient-to-r from-emerald-500 to-teal-400 text-white shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:shadow-[0_0_30px_rgba(16,185,129,0.6)] hover:-translate-y-0.5"
            }`}
          >
            Finish Quiz <FaFlagCheckered className="text-lg" />
          </button>
        ) : (
          <button
            onClick={handleNext}
            disabled={!isCurrentAnswered}
            className={`flex items-center gap-3 px-8 py-3.5 rounded-xl font-bold transition-all duration-300 ${
              !isCurrentAnswered
                ? "bg-slate-900/50 text-slate-500 border border-slate-800 cursor-not-allowed"
                : "bg-indigo-600 text-white shadow-[0_0_20px_rgba(79,70,229,0.4)] hover:bg-indigo-500 hover:shadow-[0_0_30px_rgba(79,70,229,0.6)] hover:-translate-y-0.5"
            }`}
          >
            Next <FaArrowRight />
          </button>
        )}
      </div>
    </div>
  );
}

export default Questions;
