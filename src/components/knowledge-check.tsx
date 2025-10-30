"use client";

import { useMemo, useState } from "react";

type Question = {
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
};

const questions: Question[] = [
  {
    prompt: "What does the θ parameter control on the Bloch sphere?",
    options: [
      "The probability amplitudes between |0⟩ and |1⟩",
      "The global phase of the state",
      "The number of entangled qubits",
      "The decoherence rate"
    ],
    answer: 0,
    explanation: "θ rotates the state between the north and south poles, setting the relative amplitudes of |0⟩ and |1⟩."
  },
  {
    prompt: "After applying a Hadamard gate to |0⟩, what is the probability of measuring |1⟩?",
    options: ["0", "1", "1/2", "Depends on the measurement basis"],
    answer: 2,
    explanation: "Hadamard creates (|0⟩ + |1⟩)/√2, so each basis state has equal probability 0.5."
  },
  {
    prompt: "Which phenomenon allows quantum phase estimation to infer eigenvalues?",
    options: ["Superdense coding", "Phase kickback", "Entanglement swapping", "Amplitude damping"],
    answer: 1,
    explanation: "Phase kickback transfers eigenphase information from the target to the control register, enabling estimation."
  }
];

export function KnowledgeCheck() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);

  const question = useMemo(() => questions[index], [index]);
  const isCorrect = selected !== null && selected === question.answer;

  return (
    <section className="section section--knowledge">
      <header className="section__header">
        <p className="section__eyebrow">Knowledge check</p>
        <h2>Test your understanding with quick, targeted questions.</h2>
        <p className="section__description">
          Every lesson ends with interactive checks so you can confirm mastery before moving deeper.
        </p>
      </header>

      <div className="quiz">
        <div className="quiz__panel">
          <span className="quiz__counter">
            Question {index + 1} / {questions.length}
          </span>
          <h3>{question.prompt}</h3>
          <div className="quiz__options">
            {question.options.map((option, optionIndex) => {
              const isSelected = selected === optionIndex;
              const status = selected !== null ? (optionIndex === question.answer ? "correct" : "incorrect") : null;

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSelected(optionIndex)}
                  className={`quiz__option ${isSelected ? "quiz__option--selected" : ""} ${
                    status ? `quiz__option--${status}` : ""
                  }`}
                >
                  <span>{option}</span>
                </button>
              );
            })}
          </div>
          {selected !== null && (
            <div className="quiz__feedback">
              <span className={isCorrect ? "quiz__badge quiz__badge--correct" : "quiz__badge quiz__badge--incorrect"}>
                {isCorrect ? "Correct" : "Try again"}
              </span>
              <p>{question.explanation}</p>
              <button
                type="button"
                className="button button--primary"
                onClick={() => {
                  setSelected(null);
                  setIndex((current) => (current + 1) % questions.length);
                }}
              >
                Next question
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
