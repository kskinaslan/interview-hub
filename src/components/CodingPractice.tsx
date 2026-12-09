import { useState } from "react";
import { codingChallenges } from "../data/codingChallenges";
import type { CodingChallenge, CodingLanguage } from "../data/codingChallenges";
import { saveValue } from "../services/studyStorage";

type Status = "Not Started" | "In Progress" | "Solved" | "Need Review";
type Entry = { draft: string; status: Status };
type Entries = Record<string, Entry>;
const statuses: Status[] = ["Not Started", "In Progress", "Solved", "Need Review"];
const languages: CodingLanguage[] = ["TypeScript", "Java", "SQL", "Playwright", "API Testing"];
const storageKey = "codingPractice.v1";
function readEntries(): Entries {
    try {
        const raw: unknown = JSON.parse(localStorage.getItem(storageKey) || "{}");
        if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
        const result: Entries = {};
        for (const challenge of codingChallenges) {
            const item = (raw as Record<string, unknown>)[challenge.id];
            if (!item || typeof item !== "object") continue;
            const entry = item as Partial<Entry>;
            if (typeof entry.draft === "string" && statuses.includes(entry.status as Status)) {
                result[challenge.id] = { draft: entry.draft, status: entry.status as Status };
            }
        }
        return result;
    } catch { return {}; }
}
function ChallengeEditor({ challenge, entry, onChange }: {
    challenge: CodingChallenge; entry: Entry; onChange: (entry: Entry) => void;
}) {
    const [hintOpen, setHintOpen] = useState(false);
    const [solutionOpen, setSolutionOpen] = useState(false);
    const [copyMessage, setCopyMessage] = useState("");
    async function copy(code: string) {
        try { await navigator.clipboard.writeText(code); setCopyMessage("Copied."); }
        catch { setCopyMessage("Clipboard unavailable. Select and copy the code manually."); }
    }
    return <article className="card coding-editor-card">
        <div className="question-meta"><span>{challenge.id} · {challenge.language}</span>
            <span className={`difficulty ${challenge.difficulty.toLowerCase()}`}>{challenge.difficulty}</span></div>
        <h2>{challenge.title}</h2>
        <p className="coding-prompt">{challenge.prompt}</p>
        {challenge.context && <details className="coding-context"><summary>Exercise setup</summary><p>{challenge.context}</p></details>}
        <label htmlFor="coding-editor">Your code</label>
        <textarea id="coding-editor" className="coding-editor" rows={12} wrap="off" spellCheck={false}
            autoCapitalize="off" autoCorrect="off" value={entry.draft} onChange={event => onChange({ draft: event.target.value, status: entry.status })} />
        <div className="coding-actions">
            <button onClick={() => void copy(entry.draft)}>Copy My Code</button>
            <button onClick={() => { if (entry.draft === challenge.starter || window.confirm("Replace your draft with the starter code?")) onChange({ ...entry, draft: challenge.starter }); }}>Reset Code</button>
        </div>
        <p className="coding-muted">Drafts save automatically in this browser. Set your progress below. Run code in VS Code or your local database/test environment; this editor does not execute code.</p>
        <div className="coding-actions">
            <button aria-expanded={hintOpen} onClick={() => setHintOpen(!hintOpen)}>{hintOpen ? "Hide Hint" : "Show Hint"}</button>
            <button className="primary-button" aria-expanded={solutionOpen} onClick={() => setSolutionOpen(!solutionOpen)}>{solutionOpen ? "Hide Solution" : "Show Solution"}</button>
        </div>
        {hintOpen && <div className="answer-box"><h3>Hint</h3><p>{challenge.hint}</p></div>}
        {solutionOpen && <div className="answer-box"><h3>Sample Solution</h3><pre className="coding-solution"><code>{challenge.solution}</code></pre><button onClick={() => void copy(challenge.solution)}>Copy Solution</button></div>}
        <p role="status" className="coding-muted">{copyMessage}</p>
        <label htmlFor="coding-status">Self-assessed progress</label>
        <select id="coding-status" value={entry.status} onChange={event => onChange({ ...entry, status: event.target.value as Status })}>
            {statuses.map(status => <option key={status}>{status}</option>)}
        </select>
    </article>;
}
export default function CodingPractice({ onBack }: { onBack: () => void }) {
    const [entries, setEntries] = useState(readEntries);
    const [language, setLanguage] = useState("All");
    const [difficulty, setDifficulty] = useState("All");
    const [status, setStatus] = useState("All");
    const [keyword, setKeyword] = useState("");
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [warning, setWarning] = useState("");
    const getStatus = (id: string) => entries[id]?.status ?? "Not Started";
    const solved = codingChallenges.filter(c => getStatus(c.id) === "Solved").length;
    const started = codingChallenges.filter(c => getStatus(c.id) !== "Not Started").length;
    const review = codingChallenges.filter(c => getStatus(c.id) === "Need Review").length;
    const filtered = codingChallenges.filter(c => (language === "All" || c.language === language) &&
        (difficulty === "All" || c.difficulty === difficulty) && (status === "All" || getStatus(c.id) === status) &&
        `${c.title} ${c.prompt} ${c.id}`.toLowerCase().includes(keyword.trim().toLowerCase()));
    const currentIndex = Math.max(0, filtered.findIndex(c => c.id === selectedId));
    const current = filtered[currentIndex];
    function saveEntry(id: string, entry: Entry) {
        const next = { ...entries, [id]: entry };
        setEntries(next);
        setWarning(saveValue(storageKey, JSON.stringify(next)) ? "" : "Browser storage is unavailable or full. Your latest changes may not survive a reload.");
    }
    function resetFilters() { setLanguage("All"); setDifficulty("All"); setStatus("All"); setKeyword(""); setSelectedId(null); }
    return <main className="dashboard coding-page">
        <button onClick={onBack}>← Back to Dashboard</button>
        <h1>Coding Practice</h1><p>Build interview-ready coding and test automation skills.</p>
        {warning && <p role="alert" className="storage-warning">{warning}</p>}
        <div className="stats">
            <div className="card"><p>Started</p><h2>{started}/{codingChallenges.length}</h2></div>
            <div className="card"><p>Solved</p><h2>{solved}</h2></div>
            <div className="card"><p>Need Review</p><h2>{review}</h2></div>
        </div>
        <progress aria-label="Coding challenges solved" value={solved} max={codingChallenges.length} />
        <p>{Math.round(solved / codingChallenges.length * 100)}% solved (self-assessed)</p>
        <div className="coding-language-grid">
            {languages.map(lang => <button key={lang} aria-pressed={language === lang} className={`card coding-language ${language === lang ? "selected-rating" : ""}`} onClick={() => { setLanguage(language === lang ? "All" : lang); setSelectedId(null); }}>
                <strong>{lang}</strong><span>{codingChallenges.filter(c => c.language === lang && getStatus(c.id) === "Solved").length}/{codingChallenges.filter(c => c.language === lang).length} solved</span>
            </button>)}
        </div>
        <div className="card filter-panel">
            <label htmlFor="coding-search">Search Challenges</label><input id="coding-search" type="search" value={keyword} placeholder="Search coding challenges..." onChange={e => { setKeyword(e.target.value); setSelectedId(null); }} />
            <div className="filter-grid">
                <div className="filter-field"><label htmlFor="coding-language">Language</label><select id="coding-language" value={language} onChange={e => { setLanguage(e.target.value); setSelectedId(null); }}><option value="All">All</option>{languages.map(l => <option key={l}>{l}</option>)}</select></div>
                <div className="filter-field"><label htmlFor="coding-difficulty">Difficulty</label><select id="coding-difficulty" value={difficulty} onChange={e => { setDifficulty(e.target.value); setSelectedId(null); }}><option>All</option><option>Easy</option><option>Medium</option><option>Hard</option></select></div>
                <div className="filter-field"><label htmlFor="coding-progress-filter">Progress</label><select id="coding-progress-filter" value={status} onChange={e => { setStatus(e.target.value); setSelectedId(null); }}><option>All</option>{statuses.map(s => <option key={s}>{s}</option>)}</select></div>
            </div>
            <div className="filter-summary"><p aria-live="polite">{filtered.length} of {codingChallenges.length} challenges found</p><button onClick={resetFilters}>Reset Filters</button></div>
        </div>
        {current ? <>
            <div className="filter-field"><label htmlFor="coding-challenge-select">Select Challenge</label><select id="coding-challenge-select" value={current.id} onChange={e => setSelectedId(e.target.value)}>{filtered.map(c => <option key={c.id} value={c.id}>{c.id} · {c.title} ({getStatus(c.id)})</option>)}</select></div>
            <p>Challenge {currentIndex + 1} of {filtered.length}</p>
            <ChallengeEditor key={current.id} challenge={current} entry={entries[current.id] ?? { draft: current.starter, status: "Not Started" }} onChange={entry => saveEntry(current.id, entry)} />
            <div className="question-navigation"><button disabled={currentIndex === 0} onClick={() => setSelectedId(filtered[currentIndex - 1].id)}>← Previous</button><button className="primary-button" disabled={currentIndex === filtered.length - 1} onClick={() => setSelectedId(filtered[currentIndex + 1].id)}>Next Challenge →</button></div>
        </> : <div className="card empty-state"><h2>No challenges found</h2><button onClick={resetFilters}>Clear All Filters</button></div>}
    </main>;
}
