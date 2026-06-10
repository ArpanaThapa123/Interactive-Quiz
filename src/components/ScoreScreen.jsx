import React from "react";

const getMessage = (score, total) => {
  const pct = score / total;
  if (pct === 1) return { emoji: "🏆", msg: "Perfect score! Genius level!", color: "#f59e0b" };
  if (pct >= 0.8) return { emoji: "🎉", msg: "Excellent! Almost flawless!", color: "#22c55e" };
  if (pct >= 0.6) return { emoji: "👍", msg: "Good job! Keep learning!", color: "#3b82f6" };
  if (pct >= 0.4) return { emoji: "📚", msg: "Not bad! Room to grow!", color: "#a855f7" };
  return { emoji: "😅", msg: "Aba padhai garna parcha! (Time to study!)", color: "#ef4444" };
};

const ScoreScreen = ({ score, total, onRestart }) => {
  const { emoji, msg, color } = getMessage(score, total);

  return (
    <div className="score-screen">
      <div className="score-emoji">{emoji}</div>
      <h1 className="score-title">Quiz Complete!</h1>
      <div className="score-circle" style={{ borderColor: color }}>
        <span className="score-number" style={{ color }}>{score}</span>
        <span className="score-divider">/{total}</span>
      </div>
      <p className="score-msg" style={{ color }}>{msg}</p>
      <div className="score-breakdown">
        <div className="breakdown-item correct-bg">
          ✅ Correct: {score}
        </div>
        <div className="breakdown-item wrong-bg">
          ❌ Wrong: {total - score}
        </div>
      </div>
      <button className="restart-btn" onClick={onRestart}>
        🔄 Play Again
      </button>
    </div>
  );
};

export default ScoreScreen;