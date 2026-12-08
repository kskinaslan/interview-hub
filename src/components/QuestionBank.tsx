
import { useState, useEffect } from "react";
import { questions } from "../data/questions";
import { modules } from "../data/modules";
import type { PracticeStatus } from "../types";

interface QuestionBankProps {
    onBack: () => void;
}

interface QuestionFilters {
    search: string;
    category: string;
    difficulty: string;
    practiceStatus: string;
    favoritesOnly: boolean;
}

const defaultFilters: QuestionFilters = {
    search: "",
    category: "All",
    difficulty: "All",
    practiceStatus: "All",
    favoritesOnly: false
};

export default function QuestionBank({
    onBack
}: QuestionBankProps) {

    // States

    const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
        const saved = JSON.parse(
            localStorage.getItem("questionBookmarks") || "[]"
        );

        return Array.isArray(saved) ? saved : [];
    } catch {
        return [];
    }
});

    const [filters, setFilters] =
        useState<QuestionFilters>(defaultFilters);

    const [selectedQuestionId, setSelectedQuestionId] =
        useState<string | null>(null);

    const [visibleAnswerId, setVisibleAnswerId] =
        useState<string | null>(null);

    const [ratings, setRatings] =
        useState<Record<string, PracticeStatus>>(() => {
            try {
                const saved = localStorage.getItem("questionRatings");

                return saved ? JSON.parse(saved) ?? {} : {};
            } catch {
                return {};
            }
        });

    // Save ratings

    useEffect(() => {
        localStorage.setItem(
            "questionRatings",
            JSON.stringify(ratings)
        );
    }, [ratings]);

    useEffect(() => {
    localStorage.setItem(
        "questionBookmarks",
        JSON.stringify(bookmarks)
    );
}, [bookmarks]);

    // Search and filter logic

    const keyword = filters.search.trim().toLowerCase();

    const filteredQuestions = questions.filter(question => {

        const matchesSearch =
            question.question.toLowerCase().includes(keyword) ||
            question.answer.toLowerCase().includes(keyword);

        const matchesCategory =
            filters.category === "All" ||
            question.moduleId === filters.category;

        const matchesDifficulty =
            filters.difficulty === "All" ||
            question.difficulty === filters.difficulty;

        const currentStatus =
            ratings[question.id] || "Not Practiced";

        const matchesStatus =
            filters.practiceStatus === "All" ||
            currentStatus === filters.practiceStatus;

     const matchesFavorites =
    !filters.favoritesOnly ||
    bookmarks.includes(question.id);

return (
    matchesSearch &&
    matchesCategory &&
    matchesDifficulty &&
    matchesStatus &&
    matchesFavorites
);
    });

    // Active question

    const currentIndex = Math.max(
        0,
        filteredQuestions.findIndex(
            question => question.id === selectedQuestionId
        )
    );

    const currentQuestion = filteredQuestions[currentIndex];

    const showAnswer =
        Boolean(currentQuestion) &&
        visibleAnswerId === currentQuestion?.id;

    const category = modules.find(
        module => module.id === currentQuestion?.moduleId
    );

    // Filter handlers

 function updateFilter<K extends keyof QuestionFilters>(
    name: K,
    value: QuestionFilters[K]
) {
    setFilters(previous => ({
        ...previous,
        [name]: value
    }));

    setSelectedQuestionId(null);
    setVisibleAnswerId(null);
}

    function resetFilters() {
        setFilters(defaultFilters);
        setSelectedQuestionId(null);
        setVisibleAnswerId(null);
    }

    function toggleBookmark(questionId: string) {
    setBookmarks(previous =>
        previous.includes(questionId)
            ? previous.filter(id => id !== questionId)
            : [...previous, questionId]
    );

    if (filters.favoritesOnly) {
        setSelectedQuestionId(null);
        setVisibleAnswerId(null);
    }
}

    // Question navigation

    function selectQuestion(index: number) {
        const question = filteredQuestions[index];

        if (question) {
            setSelectedQuestionId(question.id);
            setVisibleAnswerId(null);
        }
    }

    // Self-assessment

    function rateQuestion(status: PracticeStatus) {
        if (!currentQuestion) return;

        setRatings(previous => ({
            ...previous,
            [currentQuestion.id]: status
        }));

        if (
            filters.practiceStatus !== "All" &&
            filters.practiceStatus !== status
        ) {
            setSelectedQuestionId(null);
            setVisibleAnswerId(null);
        }
    }

    const ratingOptions: PracticeStatus[] = [
        "Need Practice",
        "Learning",
        "Confident"
    ];

    // Overall statistics

    const practiced = questions.filter(
        question => Boolean(ratings[question.id])
    ).length;

    const confident = questions.filter(
        question => ratings[question.id] === "Confident"
    ).length;

    const needPractice = questions.filter(
        question => ratings[question.id] === "Need Practice"
    ).length;

    return (
        <main className="dashboard practice-page">

            <button onClick={onBack}>
                ← Back to Dashboard
            </button>

            <h1>Interview Question Bank</h1>
            <p>Search, filter and practice interview questions.</p>

            {/* Overall statistics */}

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

            {/* Search and filters */}

            <div className="card filter-panel">

                <label htmlFor="question-search">
                    Search Questions
                </label>

                <input
                    id="question-search"
                    type="search"
                    placeholder="Search interview questions..."
                    value={filters.search}
                    onChange={event =>
                        updateFilter("search", event.target.value)
                    }
                />

                <div className="filter-grid">

                    <div className="filter-field">
                        <label htmlFor="category-filter">
                            Category
                        </label>

                        <select
                            id="category-filter"
                            value={filters.category}
                            onChange={event =>
                                updateFilter(
                                    "category",
                                    event.target.value
                                )
                            }
                        >
                            <option value="All">
                                All Categories
                            </option>

                            {modules.map(module => (
                                <option
                                    key={module.id}
                                    value={module.id}
                                >
                                    {module.title}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="filter-field">
                        <label htmlFor="difficulty-filter">
                            Difficulty
                        </label>

                        <select
                            id="difficulty-filter"
                            value={filters.difficulty}
                            onChange={event =>
                                updateFilter(
                                    "difficulty",
                                    event.target.value
                                )
                            }
                        >
                            <option value="All">All</option>
                            <option>Easy</option>
                            <option>Medium</option>
                            <option>Hard</option>
                        </select>
                    </div>

                    <div className="filter-field">
                        <label htmlFor="status-filter">
                            Practice Status
                        </label>

                        <select
                            id="status-filter"
                            value={filters.practiceStatus}
                            onChange={event =>
                                updateFilter(
                                    "practiceStatus",
                                    event.target.value
                                )
                            }
                        >
                            <option value="All">All</option>
                            <option>Not Practiced</option>
                            <option>Need Practice</option>
                            <option>Learning</option>
                            <option>Confident</option>
                        </select>
                    </div>

                </div>

                <div className="favorites-toggle">
    <button
        aria-pressed={filters.favoritesOnly}
        className={
            filters.favoritesOnly
                ? "favorite-active"
                : ""
        }
        onClick={() =>
            updateFilter(
                "favoritesOnly",
                !filters.favoritesOnly
            )
        }
    >
        {filters.favoritesOnly
            ? "★ Showing Favorites"
            : `☆ Favorites (${bookmarks.length})`}
    </button>
</div>

                <div className="filter-summary">

                    <p aria-live="polite">
                        {filteredQuestions.length} of{" "}
                        {questions.length} questions found
                    </p>

                    <button onClick={resetFilters}>
                        Reset Filters
                    </button>

                </div>
            </div>

            {/* Empty state */}

            {!currentQuestion ? (

                <div className="card empty-state">

                    <h2>No questions found</h2>

                    <p>
                        Try a different keyword or change your filters.
                    </p>

                    <button
                        className="primary-button"
                        onClick={resetFilters}
                    >
                        Clear All Filters
                    </button>

                </div>

            ) : (

                <>

                    {/* Question selector */}

                    <div className="filter-field">

                        <label htmlFor="question-selector">
                            Select Question
                        </label>

                        <select
                            id="question-selector"
                            value={currentQuestion.id}
                            onChange={event =>
                                selectQuestion(
                                    filteredQuestions.findIndex(
                                        question =>
                                            question.id === event.target.value
                                    )
                                )
                            }
                        >
                            {filteredQuestions.map(question => (
                                <option
                                    key={question.id}
                                    value={question.id}
                                >
                                    {question.id} - {question.question}
                                </option>
                            ))}
                        </select>

                    </div>

                    <p>
                        Question {currentIndex + 1} of{" "}
                        {filteredQuestions.length}
                    </p>

                    <progress
                        value={currentIndex + 1}
                        max={filteredQuestions.length}
                    />

                    {/* Question card */}

                    <div className="card question-card">

                        <p>{category?.title}</p>

                        <div className="question-meta">

                            <span>{currentQuestion.id}</span>

                            <span className={
                                `difficulty ${currentQuestion.difficulty.toLowerCase()}`
                            }>
                                {currentQuestion.difficulty}
                            </span>

                        </div>

                     <div className="question-title">

    <h2>{currentQuestion.question}</h2>

    <button
        className={
            bookmarks.includes(currentQuestion.id)
                ? "bookmark-button bookmarked"
                : "bookmark-button"
        }
        aria-label="Bookmark question"
        aria-pressed={
            bookmarks.includes(currentQuestion.id)
        }
        onClick={() =>
            toggleBookmark(currentQuestion.id)
        }
    >
        {bookmarks.includes(currentQuestion.id)
            ? "★"
            : "☆"}
    </button>

</div>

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
                                setVisibleAnswerId(
                                    showAnswer
                                        ? null
                                        : currentQuestion.id
                                )
                            }
                        >
                            {showAnswer
                                ? "Hide Answer"
                                : "Show Answer"}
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
                                            onClick={() =>
                                                rateQuestion(status)
                                            }
                                        >
                                            {status}
                                        </button>
                                    ))}

                                </div>
                            </div>
                        )}

                    </div>

                    {/* Navigation */}

                    <div className="question-navigation">

                        <button
                            disabled={currentIndex === 0}
                            onClick={() =>
                                selectQuestion(currentIndex - 1)
                            }
                        >
                            ← Previous
                        </button>

                        <button
                            className="primary-button"
                            disabled={
                                currentIndex === filteredQuestions.length - 1
                            }
                            onClick={() =>
                                selectQuestion(currentIndex + 1)
                            }
                        >
                            Next Question →
                        </button>

                    </div>

                </>
            )}

        </main>
    );
}
