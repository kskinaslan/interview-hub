
import { useState } from "react";
import type { Topic, StudyStatus } from "../types";
import { lessons } from "../data/lessons";

interface LessonProps {
    topic: Topic;
    hasNext: boolean;
    onBack: () => void;
    onNext: () => void;
    onStatusChange: (
        topicId: string,
        status: StudyStatus
    ) => void;
}

export default function Lesson({
    topic,
    hasNext,
    onBack,
    onNext,
    onStatusChange
}: LessonProps) {

    const [openSections, setOpenSections] =
        useState<string[]>(["Concept"]);

    const lesson = lessons.find(
        item => item.topicId === topic.id
    );

    function toggleSection(title: string) {
        setOpenSections(previous =>
            previous.includes(title)
                ? previous.filter(item => item !== title)
                : [...previous, title]
        );
    }

    const sections = lesson ? [
        {
            title: "Concept",
            content: lesson.concept
        },
        {
            title: "Key Points",
            content: lesson.keyPoints
        },
        {
            title: "Detailed Explanation",
            content: lesson.explanation
        },
        {
            title: "Real-world Example",
            content: lesson.example
        },
        {
            title: "Interview Answer",
            content: lesson.interviewAnswer
        },
        {
            title: "My Project Experience",
            content: lesson.projectExperience
        },
        {
            title: "Turkish Explanation",
            content: lesson.turkishExplanation
        },
        {
            title: "Practice Questions",
            content: lesson.practiceQuestions
        }
    ] : [];

    return (
        <main className="dashboard lesson-page">

            <button onClick={onBack}>
                ← Back to Module
            </button>

            <p>Interview Preparation</p>
            <h1>{topic.title}</h1>

            {!lesson && (
                <div className="card">
                    Lesson content is coming soon.
                </div>
            )}

            {sections.map(section => (
                <section
                    className="lesson-section"
                    key={section.title}
                >
                    <button
                        className="section-header"
                        onClick={() =>
                            toggleSection(section.title)
                        }
                        aria-expanded={
                            openSections.includes(section.title)
                        }
                    >
                        <strong>{section.title}</strong>

                        <span>
                            {openSections.includes(section.title)
                                ? "−"
                                : "+"}
                        </span>
                    </button>

                    {openSections.includes(section.title) && (
                        <div className="section-content">

                            {Array.isArray(section.content) ? (
                                <ul>
                                    {section.content.map(item => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            ) : (
                                <p>{section.content}</p>
                            )}

                        </div>
                    )}
                </section>
            ))}

            <div className="card lesson-footer">

                <label htmlFor="lesson-status">
                    Learning Status
                </label>

                <select
                    id="lesson-status"
                    value={topic.status}
                    onChange={event =>
                        onStatusChange(
                            topic.id,
                            event.target.value as StudyStatus
                        )
                    }
                >
                    <option>Not Studied</option>
                    <option>Learning</option>
                    <option>Need Practice</option>
                    <option>Mastered</option>
                </select>

                <button
                    className="primary-button"
                    onClick={onNext}
                    disabled={!hasNext}
                >
                    Next Lesson →
                </button>

            </div>

        </main>
    );
}
