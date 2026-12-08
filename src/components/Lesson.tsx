import { useState } from "react";
import type { Topic, StudyStatus } from "../types";
import { lessons } from "../data/lessons";

interface LessonProps {
    topic: Topic;
    hasNext: boolean;
    onBack: () => void;
    onNext: () => void;
    onStatusChange: (topicId: string, status: StudyStatus) => void;
    note: string;
    onSaveNote: (value: string) => boolean;
}

export default function Lesson({ topic, hasNext, onBack, onNext, onStatusChange, note, onSaveNote }: LessonProps) {
    const [openSections, setOpenSections] = useState<string[]>(["Concept"]);
    const [draft, setDraft] = useState(note);
    const [feedback, setFeedback] = useState("");
    const [saveFailed, setSaveFailed] = useState(false);
    const lesson = lessons.find(item => item.topicId === topic.id);
    const dirty = draft !== note;
    const sections = lesson ? [
        { title: "Concept", content: lesson.concept },
        { title: "Key Points", content: lesson.keyPoints },
        { title: "Detailed Explanation", content: lesson.explanation },
        { title: "Real-world Example", content: lesson.example },
        { title: "Interview Answer", content: lesson.interviewAnswer },
        { title: "My Project Experience", content: lesson.projectExperience },
        { title: "Turkish Explanation", content: lesson.turkishExplanation },
        { title: "Practice Questions", content: lesson.practiceQuestions }
    ] : [];

    function toggleSection(title: string) {
        setOpenSections(previous => previous.includes(title)
            ? previous.filter(item => item !== title) : [...previous, title]);
    }

    function save(value: string) {
        const normalized = value.trim() ? value : "";
        const success = onSaveNote(normalized);
        setSaveFailed(!success);
        if (success) setDraft(normalized);
        setFeedback(success ? (normalized ? "Note saved." : "Note deleted.") : "Could not save. Your draft is still here.");
    }

    function navigate(action: () => void) {
        if (!dirty || window.confirm("You have unsaved notes. Leave this lesson without saving?")) action();
    }

    return <main className="dashboard lesson-page">
        <button onClick={() => navigate(onBack)}>← Back to Module</button>
        <p>Interview Preparation</p><h1>{topic.title}</h1>
        {!lesson && <div className="card">Lesson content is coming soon.</div>}
        {sections.map(section => <section className="lesson-section" key={section.title}>
            <button className="section-header" onClick={() => toggleSection(section.title)}
                aria-expanded={openSections.includes(section.title)}>
                <strong>{section.title}</strong><span>{openSections.includes(section.title) ? "−" : "+"}</span>
            </button>
            {openSections.includes(section.title) && <div className="section-content">
                {Array.isArray(section.content) ? <ul>{section.content.map((item, index) => <li key={index}>{item}</li>)}</ul>
                    : <p>{section.content}</p>}
            </div>}
        </section>)}
        <section className="card notes-card" aria-labelledby="notes-heading">
            <div className="notes-heading"><h2 id="notes-heading">Personal Notes</h2>
                <span className="note-indicator">{dirty ? "Unsaved changes" : note ? "Saved" : "No notes yet"}</span></div>
            <label htmlFor="personal-note">Your own interview answer, examples or reminders</label>
            <textarea id="personal-note" value={draft} rows={7} maxLength={20000}
                placeholder="Write your notes here..." onChange={event => { setDraft(event.target.value); setFeedback(""); setSaveFailed(false); }} />
            <div className="note-actions">
                <button className="primary-button" disabled={!dirty} onClick={() => save(draft)}>Save Note</button>
                <button disabled={!note && !draft} onClick={() => {
                    if (window.confirm("Delete this lesson's note?")) save("");
                }}>Delete Note</button>
                <span className="note-indicator">{draft.length}/20000</span>
            </div>
            {feedback && <p role={saveFailed ? "alert" : "status"} className={saveFailed ? "note-error" : "note-feedback"}>{feedback}</p>}
        </section>
        <div className="card lesson-footer">
            <label htmlFor="lesson-status">Learning Status</label>
            <select id="lesson-status" value={topic.status} onChange={event => onStatusChange(topic.id, event.target.value as StudyStatus)}>
                <option>Not Studied</option><option>Learning</option><option>Need Practice</option><option>Mastered</option>
            </select>
            <button className="primary-button" disabled={!hasNext} onClick={() => navigate(onNext)}>Next Lesson →</button>
        </div>
    </main>;
}
