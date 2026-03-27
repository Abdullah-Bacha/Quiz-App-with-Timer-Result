import React, { useState } from "react";
import Questions from "./component/Qouestions";
import Timer from "./component/Timer";
import Result from "./component/Result";
import "./App.css";

function App() {
  const [isOver, setIsOver] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState({});

  return (
    <div className="min-h-screen bg-slate-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))] text-white p-4 flex flex-col items-center justify-center font-['Outfit'] antialiased">
      {!isStarted ? (
        <div className="glass-panel p-10 rounded-3xl shadow-[0_0_40px_rgba(0,0,0,0.5)] border border-slate-800 text-center max-w-md w-full animate-fade-in">
          <div className="mb-8">
            <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 mb-4 pb-2">
              Quiz Master
            </h1>
            <p className="text-slate-400 text-lg">Test your React knowledge with professional assessments.</p>
          </div>
          <button
            onClick={() => setIsStarted(true)}
            className="w-full py-4 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-bold text-lg rounded-xl shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:shadow-[0_0_30px_rgba(99,102,241,0.6)] hover:-translate-y-1 transition-all duration-300"
          >
            Start Challenge
          </button>
        </div>
      ) : !isOver ? (
        <div className="w-full max-w-3xl animate-fade-in flex flex-col gap-6">
          <Timer setIsOver={setIsOver} />
          <Questions 
            setIsOver={setIsOver} 
            selectedAnswers={selectedAnswers}
            setSelectedAnswers={setSelectedAnswers}
          />
        </div>
      ) : (
        <div className="w-full max-w-4xl animate-fade-in py-8">
          <Result selectedAnswers={selectedAnswers} />
          <div className="flex justify-center mt-10">
            <button
              onClick={() => {
                setIsStarted(false);
                setIsOver(false);
                setSelectedAnswers({});
              }}
              className="px-10 py-4 bg-slate-800 border border-slate-700 hover:bg-slate-700 hover:border-slate-500 text-white font-bold text-lg rounded-xl shadow-[0_0_15px_rgba(0,0,0,0.5)] transition-all duration-300 flex items-center gap-2"
            >
              Restart Global Quiz
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
