"use client";

import { useState } from "react";
import styles from "../final.module.css";

type Question = {
  text: string;
  options: string[];
  correct: number;
};

const questions: Question[] = [
  {
    text: "Which file in the Next.js App Router defines shared UI for a segment and its children?",
    options: ["page.tsx", "layout.tsx", "template.tsx", "route.tsx"],
    correct: 1,
  },
  {
    text: 'What does cache: "no-store" in a fetch call tell Next.js?',
    options: [
      "Cache the response for 60 seconds",
      "Use ISR with revalidation",
      "Never cache — always fetch fresh data",
      "Store data in localStorage",
    ],
    correct: 2,
  },
  {
    text: "Which hook do you use to access shared state across components without prop drilling?",
    options: ["useState", "useEffect", "useContext", "useReducer"],
    correct: 2,
  },
];

export default function QuizPage() {
  const [answers, setAnswers] = useState<(number | null)[]>([null, null, null]);
  const [submitted, setSubmitted] = useState(false);

  function pick(qi: number, oi: number) {
    if (submitted) return;
    setAnswers((a) => a.map((v, i) => (i === qi ? oi : v)));
  }

  function reset() {
    setAnswers([null, null, null]);
    setSubmitted(false);
  }

  const score = submitted ? questions.filter((q, i) => answers[i] === q.correct).length : 0;
  const allAnswered = answers.every((a) => a !== null);

  return (
      <main className={styles.page}>
        <h1 className={styles.h1}>Next.js knowledge quiz</h1>
        <p className={styles.muted}>Three questions. Pick one answer each, then submit.</p>

        {questions.map((q, qi) => (
            <div key={qi} className={styles.question}>
              <p className={styles.questionText}>{qi + 1}. {q.text}</p>
              <div className={styles.options}>
                {q.options.map((opt, oi) => {
                  const isSelected = answers[qi] === oi;
                  const isCorrect = submitted && oi === q.correct;
                  const isWrong = submitted && isSelected && oi !== q.correct;

                  const cls = [
                    styles.option,
                    isCorrect ? styles.optionCorrect : "",
                    isWrong ? styles.optionWrong : "",
                    !isCorrect && !isWrong && isSelected ? styles.optionSelected : "",
                  ].join(" ");

                  return (
                      <div key={oi} onClick={() => pick(qi, oi)} className={cls}>
                  <span className={styles.optionDot}>
                    {isCorrect ? "✓" : isWrong ? "✗" : ""}
                  </span>
                        {opt}
                      </div>
                  );
                })}
              </div>
            </div>
        ))}

        {submitted && (
            <div className={`${styles.resultBox} ${score === 3 ? styles.resultGood : score >= 2 ? styles.resultOk : styles.resultBad}`}>
              <strong>{score} / 3 correct.</strong>{" "}
              {score === 3 ? "Perfect score!" : score === 2 ? "Almost there — one slip." : "Review the material and try again."}
            </div>
        )}

        <button
            onClick={submitted ? reset : () => setSubmitted(true)}
            disabled={!submitted && !allAnswered}
            className={styles.btn}
        >
          {submitted ? "Try again" : "Submit answers"}
        </button>
      </main>
  );
}