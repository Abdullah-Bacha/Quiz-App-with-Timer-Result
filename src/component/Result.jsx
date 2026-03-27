import React from "react";
import { FaTrophy, FaCheckCircle, FaTimesCircle, FaExclamationCircle } from "react-icons/fa";
import questions from "./qouestions.json";

const Result = ({ selectedAnswers }) => {
  let score = 0;
  
  const resultsData = questions.map((q, index) => {
    const userAnswer = selectedAnswers[index];
    const isCorrect = userAnswer === q.answer;
    if (isCorrect) score++;
    
    return {
      ...q,
      userAnswer,
      isCorrect,
      isUnanswered: userAnswer === undefined
    };
  });

  const percentage = Math.round((score / questions.length) * 100);

  return (
    <div className="w-full glass-panel p-6 md:p-12 rounded-[2rem] shadow-2xl border border-slate-800 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-[-100px] right-[-100px] w-96 h-96 bg-yellow-500/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-100px] left-[-100px] w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Header */}
      <div className="text-center mb-14 relative z-10">
        <div className="relative inline-block mb-8">
          <div className="absolute inset-0 bg-yellow-500 blur-[40px] opacity-40 rounded-full"></div>
          <FaTrophy className="relative text-yellow-400 text-8xl md:text-9xl drop-shadow-xl mx-auto" />
        </div>
        <h2 className="text-5xl md:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-600 mb-6 tracking-tight">
          Quiz Completed!
        </h2>
        
        <div className="flex flex-col items-center gap-3 mt-8 bg-slate-900/50 p-8 rounded-3xl border border-slate-800/50 max-w-sm mx-auto shadow-inner">
          <div className="text-slate-400 text-sm uppercase tracking-[0.2em] font-bold">Overall Score</div>
          <div className="flex items-end gap-2">
            <span className="text-7xl font-black text-white">{percentage}<span className="text-4xl text-slate-500">%</span></span>
          </div>
          <div className="text-lg text-slate-300 mt-2 font-medium">
            You got <span className="text-emerald-400 font-bold text-2xl px-1">{score}</span> out of <span className="text-indigo-400 font-bold text-2xl px-1">{questions.length}</span> correct
          </div>
        </div>
      </div>

      {/* Detailed Review */}
      <div className="mt-16 relative z-10">
        <div className="flex items-center gap-4 mb-8">
          <h3 className="text-3xl font-bold text-white tracking-tight">Detailed Review</h3>
          <div className="h-px bg-slate-800 flex-1"></div>
        </div>
        <div className="space-y-6">
          {resultsData.map((item, index) => (
            <div 
              key={item.id} 
              className={`p-6 md:p-8 rounded-2xl border-2 transition-all ${
                item.isCorrect 
                  ? "bg-emerald-950/20 border-emerald-500/20 hover:border-emerald-500/40" 
                  : item.isUnanswered 
                    ? "bg-slate-900/50 border-slate-800 hover:border-slate-700" 
                    : "bg-rose-950/20 border-rose-500/20 hover:border-rose-500/40"
              }`}
            >
              <h4 className="flex items-start gap-4 text-xl font-semibold text-white mb-6 leading-relaxed">
                <span className={`shrink-0 w-10 h-10 rounded-full flex flex-col items-center justify-center text-sm font-bold shadow-inner ${
                  item.isCorrect ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : 
                  item.isUnanswered ? "bg-slate-800 text-slate-400 border border-slate-700" :
                  "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                }`}>
                  {index + 1}
                </span>
                <span className="mt-1.5">{item.question}</span>
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pl-14">
                {/* User Answer Block */}
                <div className="flex flex-col gap-2">
                  <span className="text-xs text-slate-400 uppercase tracking-widest font-bold">Your Answer</span>
                  <div className={`px-4 py-3 rounded-xl flex items-center gap-3 font-medium border ${
                    item.isCorrect 
                      ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
                      : item.isUnanswered
                        ? "bg-slate-800/80 text-slate-400 border-slate-700"
                        : "bg-rose-500/10 text-rose-400 border-rose-500/20"
                  }`}>
                    {item.isCorrect ? <FaCheckCircle className="text-lg shrink-0" /> : item.isUnanswered ? <FaExclamationCircle className="text-lg shrink-0 text-slate-500" /> : <FaTimesCircle className="text-lg shrink-0" />}
                    <span>{item.isUnanswered ? "(No Answer Provided)" : item.userAnswer}</span>
                  </div>
                </div>
                
                {/* Correct Answer Block - Only show if user got it wrong */}
                {!item.isCorrect && (
                  <div className="flex flex-col gap-2">
                    <span className="text-xs text-emerald-500/70 uppercase tracking-widest font-bold">Correct Answer</span>
                    <div className="px-4 py-3 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl flex items-center gap-3 font-medium">
                      <FaCheckCircle className="text-lg shrink-0" />
                      <span>{item.answer}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Result;
