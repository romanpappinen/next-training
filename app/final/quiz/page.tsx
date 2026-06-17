"use client";

import { useState } from "react";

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

  const score = submitted
    ? questions.filter((q, i) => answers[i] === q.correct).length
    : 0;
  const allAnswered = answers.every((a) => a !== null);

  return (
    <main className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-medium mb-2">Next.js knowledge quiz</h1>
      <p className="text-zinc-500 text-sm mb-8">
        Three questions. Pick one answer each, then submit.
      </p>

      <div className="space-y-8">
        {questions.map((q, qi) => (
          <div key={qi}>
            <p className="font-medium mb-3 leading-snug">
              {qi + 1}. {q.text}
            </p>
            <div className="space-y-2">
              {q.options.map((opt, oi) => {
                const isSelected = answers[qi] === oi;
                const isCorrect = submitted && oi === q.correct;
                const isWrong = submitted && isSelected && oi !== q.correct;

                let cls =
                  "flex items-center gap-3 px-4 py-3 rounded-xl border text-sm cursor-pointer transition-colors ";
                if (isCorrect) cls += "border-green-400 bg-green-50 text-green-800";
                else if (isWrong) cls += "border-red-400 bg-red-50 text-red-800";
                else if (isSelected) cls += "border-blue-400 bg-blue-50 text-blue-800";
                else cls += "border-zinc-200 hover:bg-zinc-50";

                return (
                  <div key={oi} onClick={() => pick(qi, oi)} className={cls}>
                    <span className="w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 text-xs">
                      {isCorrect ? "✓" : isWrong ? "✗" : ""}
                    </span>
                    {opt}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {submitted && (
        <div
          className={`mt-8 p-4 rounded-xl border text-sm ${
            score === 3
              ? "bg-green-50 border-green-300 text-green-800"
              : score >= 2
              ? "bg-amber-50 border-amber-300 text-amber-800"
              : "bg-red-50 border-red-300 text-red-800"
          }`}
        >
          <strong>{score} / 3 correct.</strong>{" "}
          {score === 3
            ? "Perfect score!"
            : score === 2
            ? "Almost there — one slip."
            : "Review the material and try again."}
        </div>
      )}

      <div className="mt-6">
        {submitted ? (
          <button
            onClick={reset}
            className="px-6 py-2.5 bg-zinc-900 text-white rounded-xl text-sm font-medium hover:opacity-85 transition-opacity"
          >
            Try again
          </button>
        ) : (
          <button
            onClick={() => setSubmitted(true)}
            disabled={!allAnswered}
            className="px-6 py-2.5 bg-zinc-900 text-white rounded-xl text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-85 transition-opacity"
          >
            Submit answers
          </button>
        )}
      </div>
    </main>
  );
}
