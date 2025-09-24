"use client";

import { useState } from "react";

type Question = {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
};

const QUESTIONS: Question[] = [
  {
    id: 1,
    question: "Which language runs in a web browser?",
    options: ["Python", "C++", "JavaScript", "Rust"],
    correctIndex: 2,
    explanation: "JavaScript is the primary language that runs natively in web browsers.",
  },
  {
    id: 2,
    question: "What does CSS stand for?",
    options: [
      "Computer Style Sheets",
      "Cascading Style Sheets",
      "Creative Style System",
      "Central Style Syntax",
    ],
    correctIndex: 1,
    explanation: "CSS stands for Cascading Style Sheets and is used for styling HTML.",
  },
  {
    id: 3,
    question: "Which HTTP method is typically used to retrieve data?",
    options: ["POST", "PUT", "GET", "DELETE"],
    correctIndex: 2,
    explanation: "GET is used to request data from a server without modifying it.",
  },
];

export default function QuizPage() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const q = QUESTIONS[index];

  const handleSelect = (i: number) => {
    if (answered) return; // prevent changing after checking
    setSelected(i);
  };

  const handleCheck = () => {
    if (selected === null) return; // do nothing until user selects
    setAnswered(true);
    if (selected === q.correctIndex) setScore((s) => s + 1);
  };

  const handleNext = () => {
    // if not answered, require check first
    if (!answered) return;
    if (index + 1 < QUESTIONS.length) {
      setIndex((i) => i + 1);
      setSelected(null);
      setAnswered(false);
    } else {
      setShowResults(true);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setShowResults(false);
  };

  return (
    <main
      style={{
        fontFamily: "Arial, sans-serif",
        background: "#f6f8fb",
        minHeight: "100vh",
        padding: 36,
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
      }}
    >
      <section
        style={{
          width: "100%",
          maxWidth: 900,
          background: "white",
          borderRadius: 12,
          padding: 24,
          boxShadow: "0 8px 30px rgba(15, 23, 42, 0.06)",
        }}
        aria-live="polite"
      >
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#0b5cff" }}>
            🧠 Quick Quiz
          </h1>
          <div style={{ fontSize: 14, color: "#475569" }}>
            Question {index + 1} / {QUESTIONS.length}
          </div>
        </header>

        {!showResults ? (
          <>
            <div style={{ marginBottom: 16 }}>
              <h2 style={{ margin: "0 0 8px 0", fontSize: 18 }}>{q.question}</h2>
              <div style={{ fontSize: 13, color: "#6b7280" }}>
                Choose the best answer and click <strong>Check Answer</strong>.
              </div>
            </div>

            <div style={{ display: "grid", gap: 10, marginBottom: 16 }}>
              {q.options.map((opt, i) => {
                // styling logic
                let background = "#ffffff";
                let border = "1px solid #e6eef9";
                let color = "#0b1220";

                if (answered) {
                  if (i === q.correctIndex) {
                    background = "#dcfce7"; // greenish
                    border = "1px solid #10b981";
                    color = "#065f46";
                  } else if (selected === i && i !== q.correctIndex) {
                    background = "#fee2e2"; // reddish
                    border = "1px solid #ef4444";
                    color = "#7f1d1d";
                  } else {
                    background = "#fafafa";
                  }
                } else {
                  if (selected === i) {
                    background = "#eef2ff";
                    border = "1px solid #6366f1";
                  }
                }

                return (
                  <button
                    key={i}
                    onClick={() => handleSelect(i)}
                    disabled={answered}
                    aria-pressed={selected === i}
                    style={{
                      textAlign: "left",
                      padding: "12px 14px",
                      borderRadius: 8,
                      background,
                      border,
                      color,
                      fontSize: 15,
                      cursor: answered ? "default" : "pointer",
                      boxShadow: selected === i && !answered ? "0 4px 12px rgba(99,102,241,0.12)" : undefined,
                    }}
                  >
                    <span style={{ marginRight: 12, fontWeight: 700 }}>{String.fromCharCode(65 + i)}.</span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* Feedback */}
            {answered && (
              <div style={{ marginBottom: 16, padding: 12, borderRadius: 8, background: "#f8fafc", border: "1px solid #e6eef9" }}>
                {selected === q.correctIndex ? (
                  <div style={{ color: "#065f46", fontWeight: 700 }}>Correct ✅</div>
                ) : (
                  <div style={{ color: "#7f1d1d", fontWeight: 700 }}>
                    Incorrect — correct answer is{" "}
                    <strong>
                      {String.fromCharCode(65 + q.correctIndex)}. {q.options[q.correctIndex]}
                    </strong>
                  </div>
                )}
                {q.explanation && <div style={{ marginTop: 8, color: "#374151" }}>{q.explanation}</div>}
              </div>
            )}

            {/* Controls */}
            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", alignItems: "center" }}>
              {!answered ? (
                <button
                  onClick={handleCheck}
                  disabled={selected === null}
                  style={{
                    padding: "10px 14px",
                    borderRadius: 8,
                    background: selected === null ? "#e6eef9" : "#0b5cff",
                    color: selected === null ? "#94a3b8" : "white",
                    border: "none",
                    cursor: selected === null ? "not-allowed" : "pointer",
                    fontWeight: 700,
                  }}
                >
                  Check Answer
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  style={{
                    padding: "10px 14px",
                    borderRadius: 8,
                    background: "#06d6a0",
                    color: "white",
                    border: "none",
                    cursor: "pointer",
                    fontWeight: 700,
                  }}
                >
                  {index + 1 < QUESTIONS.length ? "Next Question" : "See Results"}
                </button>
              )}
            </div>
          </>
        ) : (
          // Results view
          <div style={{ textAlign: "center", padding: 20 }}>
            <h2 style={{ margin: "0 0 8px 0", fontSize: 20 }}>Quiz Complete</h2>
            <div style={{ fontSize: 48, fontWeight: 800, color: "#0b5cff" }}>{score} / {QUESTIONS.length}</div>
            <p style={{ color: "#475569", marginTop: 8 }}>
              {score === QUESTIONS.length
                ? "Perfect score — well done!"
                : score >= Math.ceil(QUESTIONS.length / 2)
                ? "Good job — you passed!"
                : "Keep practicing — you can improve!"}
            </p>

            <div style={{ marginTop: 18, display: "flex", gap: 10, justifyContent: "center" }}>
              <button
                onClick={handleRestart}
                style={{
                  padding: "10px 14px",
                  borderRadius: 8,
                  background: "#0b5cff",
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: 700,
                }}
              >
                Restart Quiz
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
