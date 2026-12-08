
import { useState, useEffect } from "react";
import { questions } from "../data/questions";
import { modules } from "../data/modules";
import type { PracticeStatus } from "../types";

interface QuestionBankProps {
    onBack: () => void;
}

export default function QuestionBank({
    onBack
}: QuestionBankProps) {

    const [currentIndex, setCurrentIndex] = useState(0);

    const [showAnswer, setShowAnswer] = useState(false);

    const [ratings, setRatings] =
        useState<Record<string, PracticeStatus>>(() => {
            try {
                const saved = localStorage.getItem("questionRatings");

                return saved ? JSON.parse(saved) ?? {} : {};
            } catch {
                return {};
            }
        });

    useEffect(() => {
        localStorage.setItem(
            "questionRatings",
            JSON.stringify(ratings)
        );
    }, [ratings]);

    const currentQuestion = questions[currentIndex];

    const category = modules.find(
        module => module.id === currentQuestion.moduleId
    );

    function nextQuestion() {
        if (currentIndex < questions.length - 1) {
            setCurrentIndex(previous => previous + 1);
            setShowAnswer(false);
        }
    }

    function previousQuestion() {
        if (currentIndex > 0) {
            setCurrentIndex(previous => previous - 1);
            setShowAnswer(false);
        }
    }

    function rateQuestion(status: PracticeStatus) {
        setRatings(previous => ({
            ...previous,
            [currentQuestion.id]: status
        }));
    }

    const practiced = Object.keys(ratings).length;

    const confident = Object.values(ratings).filter(
        status => status === "Confident"
    ).length;

    const needPractice = Object.values(ratings).filter(
        status => status === "Need Practice"
    ).length;

    const ratingOptions: PracticeStatus[] = [
        "Need Practice",
        "Learning",
        "Confident"
    ];

    return (
        <main className="dashboard practice-page">

            <button onClick={onBack}>
                ← Back to Dashboard
            </button>

            <h1>Interview Practice</h1>

            <p>{category?.title}</p>

            <div className="stats">

                <div className="card">
                    <p>Practiced</p>
                    <h2>{practiced}/{questions.length}</h2>
                </div>

                <div className="card">
                    <p>Confident</p>
                    <h2>{confident}</h2>
                </div>

                <div className="card">
                    <p>Need Practice</p>
                    <h2>{needPractice}</h2>
                </div>

            </div>

            <p>
                Question {currentIndex + 1} of {questions.length}
            </p>

            <progress
                value={currentIndex + 1}
                max={questions.length}
            />

            <div className="card question-card">

                <div className="question-meta">

                    <span>{currentQuestion.id}</span>

                    <span className={
                        `difficulty ${currentQuestion.difficulty.toLowerCase()}`
                    }>
                        {currentQuestion.difficulty}
                    </span>

                </div>

                <h2>{currentQuestion.question}</h2>

                <p>
                    Try answering before revealing the answer.
                </p>

                {showAnswer && (
                    <div
                        className="answer-box"
                        data-testid="interview-answer"
                    >
                        <h3>Sample Interview Answer</h3>

                        <p>{currentQuestion.answer}</p>
                    </div>
                )}

                <button
                    className="primary-button answer-button"
                    onClick={() =>
                        setShowAnswer(previous => !previous)
                    }
                >
                    {showAnswer ? "Hide Answer" : "Show Answer"}
                </button>

                {showAnswer && (
                    <div className="rating-section">

                        <h3>How well did you answer?</h3>

                        <div className="rating-buttons">

                            {ratingOptions.map(status => (
                                <button
                                    key={status}
                                    aria-pressed={
                                        ratings[currentQuestion.id] === status
                                    }
                                    className={
                                        ratings[currentQuestion.id] === status
                                            ? "selected-rating"
                                            : ""
                                    }
                                    onClick={() => rateQuestion(status)}
                                >
                                    {status}
                                </button>
                            ))}

                        </div>

                    </div>
                )}

            </div>

            <div className="question-navigation">

                <button
                    onClick={previousQuestion}
                    disabled={currentIndex === 0}
                >
                    ← Previous
                </button>

                <button
                    className="primary-button"
                    onClick={nextQuestion}
                    disabled={currentIndex === questions.length - 1}
                >
                    Next Question →
                </button>

            </div>

        </main>
    );
}
