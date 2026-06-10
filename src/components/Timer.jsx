import React, { useEffect, useState } from "react";

const TIMER_MAX = 15;

const Timer = ({ onTimeUp, questionIndex }) => {
  const [timeLeft, setTimeLeft] = useState(TIMER_MAX);

  useEffect(() => {
    setTimeLeft(TIMER_MAX);
  }, [questionIndex]);

  useEffect(() => {
    if (timeLeft === 0) {
      onTimeUp();
      return;
    }
    const interval = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft, onTimeUp]);

  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDash = (timeLeft / TIMER_MAX) * circumference;
  const isUrgent = timeLeft <= 5;

  return (
    <div className={`timer-wrapper ${isUrgent ? "urgent" : ""}`}>
      <svg width="60" height="60" viewBox="0 0 60 60">
        <circle
          cx="30" cy="30" r={radius}
          fill="none"
          stroke="#2d2a4a"
          strokeWidth="4"
        />
        <circle
          cx="30" cy="30" r={radius}
          fill="none"
          stroke={isUrgent ? "#ef4444" : "#f59e0b"}
          strokeWidth="4"
          strokeDasharray={`${strokeDash} ${circumference}`}
          strokeLinecap="round"
          transform="rotate(-90 30 30)"
          style={{ transition: "stroke-dasharray 0.9s linear" }}
        />
      </svg>
      <span className="timer-text">{timeLeft}s</span>
    </div>
  );
};

export default Timer;