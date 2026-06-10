import React, { useState } from "react";
import Timer from "./Timer";

const QuizCard = ({ question, onAnswer, questionIndex }) => {
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);

  const handleSelect = (option) => {
    if (revealed) return;
    setSelected(option);
    setRevealed(true);
    setTimeout(() => {
      onAnswer(option === question.answer);
      setSelected(null);
      setRevealed(false);
    }, 1000);
  };

  const handleTimeUp = () => {
    if (revealed) return;
    setRevealed(true);
    setSelected("__timeout__");
    setTimeout(() => {
      onAnswer(false);
      setSelected(null);
      setRevealed(false);
    }, 1000);
  };

  const getOptionClass = (option) => {
    if (!revealed) return "option-btn";
    if (option === question.answer) return "option-btn correct";
    if (option === selected) return "option-btn wrong";
    return "option-btn dimmed";
  };

  return (
    <div className="quiz-card">
      <div className="card-header">
        <span className="category-badge">{question.category}</span>
        <Timer onTimeUp={handleTimeUp} questionIndex={questionIndex} />
      </div>

      <h2 className="question-text">{question.question}</h2>

      <div className="options-grid">
        {question.options.map((option, idx) => (
          <button
            key={idx}
            className={getOptionClass(option)}
            onClick={() => handleSelect(option)}
          >
            <span className="option-letter">
              {["A", "B", "C", "D"][idx]}
            </span>
            <span className="option-text">{option}</span>
          </button>
        ))}
      </div>

      {revealed && selected === "__timeout__" && (
        <p className="timeout-msg">⏰ Time's up!</p>
      )}
    </div>
  );
};

export default QuizCard;