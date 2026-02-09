import React, { useState } from "react";
import Questions from "./component/Qouestions";
import Timer from "./component/Timer";
import Result from "./component/Result";

function App() {
  const [isOver, setIsOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isStarted, setIsStarted] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 p-4 flex flex-col items-center justify-center">
      {!isStarted ? (
        <div className="bg-white p-8 rounded-xl shadow-lg text-center">
          <h1 className="text-3xl font-bold text-blue-600 mb-6">
            Welcome to the Quiz
          </h1>
          <button
            onClick={() => setIsStarted(true)}
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition duration-300"
          >
            Start Quiz
          </button>
        </div>
      ) : !isOver ? (
        <>
          {/* Timer */}
          <Timer setIsOver={setIsOver} />

          {/* Questions */}
          <Questions setIsOver={setIsOver} setScore={setScore} />
        </>
      ) : (
        <>
          {/* Result */}
          <Result score={score} />
          <button
            onClick={() => {
              setIsStarted(false);
              setIsOver(false);
              setScore(0);
            }}
            className="mt-6 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition duration-300"
          >
            Restart Quiz
          </button>
        </>
      )}
    </div>
  );
}

export default App;
