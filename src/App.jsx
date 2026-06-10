import React, { useState, useCallback } from "react";
import allQuestions from "./data/questions";
import ProgressBar from "./components/ProgressBar";
import QuizCard from "./components/QuizCard";
import ScoreScreen from "./components/ScoreScreen";
import "./App.css";

const QUESTIONS_PER_QUIZ = 10;

const getShuffledQuestions = () => {
  return [...allQuestions]
    .sort(() => Math.random() - 0.5)
    .slice(0, QUESTIONS_PER_QUIZ);
};

const App = () => {
  const [questions, setQuestions] = useState(getShuffledQuestions);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [started, setStarted] = useState(false);

  const handleAnswer = (isCorrect) => {
    if (isCorrect) setScore((s) => s + 1);
    if (currentIndex + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrentIndex((i) => i + 1);
    }
  };

  const handleRestart = useCallback(() => {
    setQuestions(getShuffledQuestions());
    setCurrentIndex(0);
    setScore(0);
    setFinished(false);
    setStarted(false);
  }, []);

  if (!started) {
    return (
      <div className="app">
        <div className="start-screen">
          <div className="start-logo">🧠</div>
          <h1 className="start-title">QuizNepal</h1>
          <p className="start-sub">Tech · Nepal · Movies · Science</p>
          <ul className="start-rules">
            <li>⏱ 15 seconds per question</li>
            <li>4 options to choose from</li>
            <li>10 questions total</li>
            <li>🔀 Questions shuffle every attempt!</li>
          </ul>
          <button className="start-btn" onClick={() => setStarted(true)}>
            Start Quiz 🚀
          </button>
        </div>
      </div>
    );
  }

  if (finished) {
    return (
      <div className="app">
        <ScoreScreen score={score} total={questions.length} onRestart={handleRestart} />
      </div>
    );
  }

  return (
    <div className="app">
      <div className="quiz-container">
        <ProgressBar current={currentIndex + 1} total={questions.length} />
        <QuizCard
          question={questions[currentIndex]}
          onAnswer={handleAnswer}
          questionIndex={currentIndex}
        />
      </div>
    </div>
  );
};

export default App;