import { useCallback, useEffect, useRef, useState } from "react";
import { questions } from "../data/questions";
import { modules } from "../data/modules";
import { codingChallenges } from "../data/codingChallenges";
import type { InterviewQuestion, LearningModule } from "../types";
import { advancedKey, createBackup, dayKey, defaultSettings, dueQuestions, nextReview, parseBackup, ratingOptions, readAdvanced, readRatings, readRecord, restoreBackup, sampleQuestions, secondsRemaining, validSettings } from "../services/advancedStudy";
import type { AdvancedData, Rating, Session, Settings } from "../services/advancedStudy";
import { saveValue } from "../services/studyStorage";

type Tab = "Mock Interview" | "Due Review" | "Daily Plan" | "Analytics" | "Settings";
const tabs: Tab[] = ["Mock Interview", "Due Review", "Daily Plan", "Analytics", "Settings"];
type RunningSession = { id: string; items: InterviewQuestion[]; started: number; deadline: number; ratings: Record<string, Rating> };
function formatTime(seconds: number) { return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`; }
function formatDate(at: number) { return new Date(at).toLocaleString(); }
function RatingButtons({ value, onRate }: { value?: Rating; onRate: (rating: Rating) => void }) {
    return <div className="rating-buttons">{ratingOptions.map(rating => <button key={rating} aria-pressed={value === rating} className={value === rating ? "selected-rating" : ""} onClick={() => onRate(rating)}>{rating}</button>)}</div>;
}
function MockInterview({ settings, onRate, onFinish, onActive }: { settings: Settings; onRate: (id: string, rating: Rating) => void; onFinish: (session: Session) => void; onActive: (active: boolean) => void }) {
    const [category, setCategory] = useState("All");
    const [difficulty, setDifficulty] = useState("All");
    const [count, setCount] = useState(settings.questionCount);
    const [minutes, setMinutes] = useState(settings.minutes);
    const [session, setSession] = useState<RunningSession | null>(null);
    const [index, setIndex] = useState(0);
    const [visible, setVisible] = useState(false);
    const [draft, setDraft] = useState("");
    const [remaining, setRemaining] = useState(0);
    const [summary, setSummary] = useState<Session | null>(null);
    const finished = useRef(false);
    const pool = questions.filter(q => (category === "All" || category === q.moduleId) && (difficulty === "All" || difficulty === q.difficulty));
    const finish = useCallback((timedOut: boolean) => {
        if (!session || finished.current) return;
        finished.current = true;
        const results = Object.values(session.ratings);
        const result: Session = { id: session.id, at: Date.now(), total: session.items.length, attempted: results.length,
            confident: results.filter(r => r === "Confident").length, elapsed: Math.min(Math.round((session.deadline - session.started) / 1000), Math.max(0, Math.floor((Date.now() - session.started) / 1000))), timedOut };
        setSummary(result); setSession(null); onActive(false); onFinish(result);
    }, [session, onActive, onFinish]);
    useEffect(() => {
        if (!session) return;
        const tick = () => {
            const seconds = secondsRemaining(session.deadline);
            setRemaining(seconds);
            if (!seconds) finish(true);
        };
        const timer = window.setInterval(tick, 250);
        return () => window.clearInterval(timer);
    }, [session, finish]);
    function start() {
        if (!pool.length) return;
        const started = Date.now();
        finished.current = false;
        setSummary(null); setIndex(0); setVisible(false); setDraft("");
        setRemaining(minutes * 60);
        setSession({ id: `${started}-${Math.random().toString(36).slice(2, 10)}`, items: sampleQuestions(pool, count), started, deadline: started + minutes * 60_000, ratings: {} });
        onActive(true);
    }
    function rate(rating: Rating) {
        if (!session || finished.current) return;
        if (!secondsRemaining(session.deadline)) { finish(true); return; }
        const id = session.items[index].id;
        if (session.ratings[id]) return;
        setSession({ ...session, ratings: { ...session.ratings, [id]: rating } });
        onRate(id, rating);
    }
    if (summary) return <section className="card advanced-stack">
        <h2>Session complete</h2><p>{summary.timedOut ? "Time is up." : "You ended the session."} Self-assessed results, not an AI score.</p>
        <div className="stats advanced-stats"><div className="card"><p>Rated</p><h2>{summary.attempted}/{summary.total}</h2></div><div className="card"><p>Confident</p><h2>{summary.confident}</h2></div><div className="card"><p>Elapsed</p><h2>{formatTime(summary.elapsed)}</h2></div></div>
        <p>{summary.total - summary.attempted} unanswered or unrated. Rated questions were added to your review schedule.</p>
        <button className="primary-button" onClick={() => setSummary(null)}>New Session</button>
    </section>;
    if (!session) return <section className="card advanced-stack">
        <h2>Timed mock interview</h2><p>Random, non-repeating questions. Answer aloud or type a private scratch draft, reveal the sample answer and rate yourself.</p>
        <div className="advanced-grid"><label>Category<select value={category} onChange={e => setCategory(e.target.value)}><option value="All">All categories</option>{modules.map(m => <option key={m.id} value={m.id}>{m.title}</option>)}</select></label>
        <label>Difficulty<select value={difficulty} onChange={e => setDifficulty(e.target.value)}>{["All", "Easy", "Medium", "Hard"].map(d => <option key={d}>{d}</option>)}</select></label>
        <label>Question count (1–30)<input type="number" min={1} max={30} value={count} onChange={e => setCount(Math.max(1, Math.min(30, Math.round(Number(e.target.value) || 1))))} /></label>
        <label>Time limit (minutes)<input type="number" min={1} max={60} value={minutes} onChange={e => setMinutes(Math.max(1, Math.min(60, Math.round(Number(e.target.value) || 1))))} /></label></div>
        <p>{Math.min(count, pool.length)} of {pool.length} matching questions will be selected.</p><button className="primary-button" disabled={!pool.length} onClick={start}>Start Mock Interview →</button>
        <small>Active sessions and scratch answers are not restored after a reload. Completed summaries and ratings are saved locally.</small>
    </section>;
    const current = session.items[index];
    const rated = session.ratings[current.id];
    return <section className="card advanced-stack">
        <div className="advanced-row"><span>Question {index + 1} of {session.items.length} · {current.difficulty}</span><strong className={`interview-timer ${remaining <= 30 ? "timer-urgent" : ""}`} role="timer" aria-label="Time remaining">{formatTime(remaining)}</strong></div>
        <progress aria-label="Session questions" value={index + 1} max={session.items.length} />
        <h2>{current.question}</h2><label>Your scratch answer (optional)<textarea rows={5} value={draft} onChange={e => setDraft(e.target.value)} placeholder="Answer in your own words..." /></label>
        <button aria-expanded={visible} onClick={() => setVisible(!visible)}>{visible ? "Hide Sample Answer" : "Show Sample Answer"}</button>
        {visible && <><div className="answer-box"><h3>Sample Answer</h3><p>{current.answer}</p></div>{rated ? <p>Rated: {rated}</p> : <RatingButtons onRate={rate} />}</>}
        <div className="advanced-row"><button onClick={() => { if (window.confirm("Finish this session now?")) finish(false); }}>Finish Early</button><button className="primary-button" onClick={() => { if (!secondsRemaining(session.deadline)) { finish(true); return; } if (index === session.items.length - 1) finish(false); else { setIndex(index + 1); setVisible(false); setDraft(""); } }}>{index === session.items.length - 1 ? "Finish Session" : rated ? "Next Question →" : "Skip / Next →"}</button></div>
    </section>;
}
function ReviewQueue({ data, ratings, now, onRate }: { data: AdvancedData; ratings: Record<string, Rating>; now: number; onRate: (id: string, rating: Rating) => void }) {
    const [visibleId, setVisibleId] = useState("");
    const [selectedId, setSelectedId] = useState("");
    const due = dueQuestions(questions, data.reviews, ratings, now);
    const current = due.find(q => q.id === selectedId) ?? due[0];
    const future = questions.filter(q => data.reviews[q.id] && data.reviews[q.id].due > now).sort((a, b) => data.reviews[a.id].due - data.reviews[b.id].due);
    return <section className="card advanced-stack"><h2>Spaced repetition</h2><p>{due.length} due · {future.length} scheduled for later</p><p>Weak or learning ratings from Question Bank are eligible until scheduled. Mock and review ratings schedule a new review: Need Practice in 10 minutes, Learning in one day, Confident in 3–30 days.</p>
        {current ? <><label>Select due question<select value={current.id} onChange={e => { setSelectedId(e.target.value); setVisibleId(""); }}>{due.map(q => <option key={q.id} value={q.id}>{q.id} — {q.question}</option>)}</select></label><h3>{current.question}</h3><button aria-expanded={visibleId === current.id} onClick={() => setVisibleId(visibleId === current.id ? "" : current.id)}>{visibleId === current.id ? "Hide Answer" : "Show Answer"}</button>
        {visibleId === current.id && <><div className="answer-box"><p>{current.answer}</p></div><RatingButtons onRate={rating => { onRate(current.id, rating); setSelectedId(""); setVisibleId(""); }} /></>}</> : <div className="empty-state"><h3>No questions due</h3><p>Rate questions in Practice or start a mock interview to build your review queue.</p></div>}
        {future.length > 0 && <details><summary>Upcoming reviews ({future.length})</summary><div className="advanced-upcoming">{future.slice(0, 15).map(q => <div key={q.id}><strong>{q.question}</strong><p>{formatDate(data.reviews[q.id].due)}</p></div>)}</div></details>}
    </section>;
}
function DailyPlan({ data, now, onToggle }: { data: AdvancedData; now: number; onToggle: (id: string) => void }) {
    const today = dayKey(new Date(now));
    const completed = new Set(data.plans[today] ?? []);
    const completedSessions = data.sessions.filter(s => dayKey(new Date(s.at)) === today).length;
    const tasks = [["lessons", `Study ${data.settings.lessons} lessons`], ["questions", `Practise ${data.settings.questions} interview questions`], ["coding", `Solve ${data.settings.coding} coding challenges`], ["review", "Complete today's due reviews"], ["mock", "Complete a mock interview"]];
    return <section className="card advanced-stack"><h2>Daily study plan</h2><p>{today} · {completed.size}/{tasks.length} tasks checked off</p><progress aria-label="Daily plan completion" value={completed.size} max={tasks.length} />
        {tasks.map(([id, label]) => <label key={id} className="advanced-check"><input type="checkbox" checked={completed.has(id)} onChange={() => onToggle(id)} /><span>{label}</span></label>)}
        <p>Check off tasks yourself after completing them. Daily targets are editable in Settings.</p><p>Today's recorded mock sessions: {completedSessions} · Review ratings: {data.reviewActivity[today] ?? 0}</p>
    </section>;
}
function Analytics({ data, learningModules, ratings, now }: { data: AdvancedData; learningModules: LearningModule[]; ratings: Record<string, Rating>; now: number }) {
    const topics = learningModules.flatMap(m => m.topics);
    const mastered = topics.filter(t => t.status === "Mastered").length;
    const practiced = questions.filter(q => ratings[q.id]).length;
    const confident = questions.filter(q => ratings[q.id] === "Confident").length;
    const coding = readRecord<{ status?: string }>("codingPractice.v1");
    const solved = codingChallenges.filter(c => coding[c.id]?.status === "Solved").length;
    const due = dueQuestions(questions, data.reviews, ratings, now).length;
    const recentDays = Array.from({ length: 7 }, (_, i) => { const date = new Date(now); date.setDate(date.getDate() - (6 - i)); return dayKey(date); });
    return <div className="advanced-stack"><section className="card advanced-stack"><h2>Preparation analytics</h2><p>Current local, self-assessed progress.</p>
        {[["Mastered lessons", mastered, topics.length], ["Rated questions", practiced, questions.length], ["Confident questions", confident, questions.length], ["Solved coding challenges", solved, codingChallenges.length]].map(([label, value, total]) => <div key={label}><div className="advanced-row"><strong>{label}</strong><span>{value}/{total}</span></div><progress aria-label={String(label)} value={Number(value)} max={Number(total) || 1} /></div>)}
        <p>{due} reviews due · {data.sessions.length} recorded mock sessions (latest 500 retained)</p></section>
        <section className="card advanced-stack"><h2>Module progress</h2>{learningModules.map(m => { const qs = questions.filter(q => q.moduleId === m.id); const done = qs.filter(q => ratings[q.id] === "Confident").length; const learned = m.topics.filter(t => t.status === "Mastered").length; return <div key={m.id} className="advanced-module"><strong>{m.title}</strong><span>Lessons mastered: {learned}/{m.topics.length}</span><progress aria-label={`${m.title} mastered lessons`} value={learned} max={m.topics.length || 1} /><span>Confident answers: {done}/{qs.length}</span><progress aria-label={`${m.title} confident answers`} value={done} max={qs.length || 1} /></div>; })}</section>
        <section className="card advanced-stack"><h2>Last 7 days</h2><div className="advanced-table-wrap"><table><thead><tr><th>Date</th><th>Mock sessions</th><th>Review ratings</th><th>Plan tasks</th></tr></thead><tbody>{recentDays.map(day => <tr key={day}><td>{day}</td><td>{data.sessions.filter(s => dayKey(new Date(s.at)) === day).length}</td><td>{data.reviewActivity[day] ?? 0}</td><td>{new Set(data.plans[day] ?? []).size}/5</td></tr>)}</tbody></table></div></section>
        <section className="card advanced-stack"><h2>Recent mock sessions</h2>{data.sessions.length === 0 ? <p>No sessions yet.</p> : <div className="advanced-table-wrap"><table><thead><tr><th>Date</th><th>Rated</th><th>Confident</th><th>Time</th><th>End</th></tr></thead><tbody>{data.sessions.slice(0, 20).map(s => <tr key={s.id}><td>{formatDate(s.at)}</td><td>{s.attempted}/{s.total}</td><td>{s.confident}</td><td>{formatTime(s.elapsed)}</td><td>{s.timedOut ? "Time limit" : "Finished"}</td></tr>)}</tbody></table></div>}</section>
    </div>;
}
function SettingsPanel({ settings, onSave }: { settings: Settings; onSave: (settings: Settings) => void }) {
    const [draft, setDraft] = useState(settings);
    const [message, setMessage] = useState("");
    const fields: [keyof Settings, string, number][] = [["questionCount", "Default mock question count", 30], ["minutes", "Default mock time (minutes)", 60], ["lessons", "Daily lessons", 20], ["questions", "Daily interview questions", 100], ["coding", "Daily coding challenges", 20]];
    function download() {
        try {
            const backup = createBackup();
            const text = JSON.stringify(backup, null, 2);
            parseBackup(text);
            const url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
            const link = document.createElement("a"); link.href = url; link.download = `interview-hub-backup-${dayKey()}.json`; document.body.appendChild(link); link.click(); link.remove(); window.setTimeout(() => URL.revokeObjectURL(url), 1000);
            setMessage("Backup download requested.");
        } catch (error) { setMessage(error instanceof Error ? error.message : "Backup failed."); }
    }
    async function upload(file: File) {
        try {
            if (file.size > 5_000_000) throw new Error("Backup exceeds the 5 MB limit.");
            const backup = parseBackup(await file.text());
            if (!window.confirm("Replace all Interview Hub data on this browser with this backup? Export your current data first if needed.")) { setMessage("Restore cancelled."); return; }
            restoreBackup(backup); window.location.reload();
        } catch (error) { setMessage(error instanceof Error ? error.message : "Restore failed."); }
    }
    return <div className="advanced-stack"><section className="card advanced-stack"><h2>Study preferences</h2><form className="advanced-stack" onSubmit={e => { e.preventDefault(); if (!validSettings(draft)) { setMessage("Enter valid whole numbers."); return; } onSave(draft); setMessage("Preferences updated for this session. Check storage warning if shown."); }}><div className="advanced-grid">{fields.map(([key, label, max]) => <label key={key}>{label}<input type="number" min={1} max={max} step={1} required value={draft[key]} onChange={e => setDraft(old => ({ ...old, [key]: Number(e.target.value) }))} /></label>)}</div><div className="advanced-row"><button type="button" onClick={() => setDraft({ ...defaultSettings })}>Default Values</button><button className="primary-button" type="submit">Save Preferences</button></div></form></section>
        <section className="card advanced-stack"><h2>Backup & restore</h2><p>Export progress, notes, bookmarks, question ratings, coding drafts, reviews, sessions and preferences and career data to a JSON file. The file may contain your private notes and code; keep it somewhere safe. Cloud sync is optional in the v3.0 lab.</p><button className="primary-button" onClick={download}>Export Backup</button><label>Restore an Interview Hub backup<input type="file" accept=".json,application/json" onChange={e => { const file = e.target.files?.[0]; e.target.value = ""; if (file) void upload(file); }} /></label><p role="status">{message}</p></section></div>;
}
export default function AdvancedHub({ learningModules, onBack }: { learningModules: LearningModule[]; onBack: () => void }) {
    const [tab, setTab] = useState<Tab>("Mock Interview");
    const [data, setData] = useState(readAdvanced);
    const [ratings, setRatings] = useState(readRatings);
    const [now, setNow] = useState(Date.now);
    const [active, setActive] = useState(false);
    const [warning, setWarning] = useState("");
    const dataRef = useRef(data);
    const ratingsRef = useRef(ratings);
    useEffect(() => { const timer = window.setInterval(() => setNow(Date.now()), 1000); return () => window.clearInterval(timer); }, []);
    const update = useCallback((change: (previous: AdvancedData) => AdvancedData) => {
        const next = change(dataRef.current); dataRef.current = next; setData(next);
        const saved = saveValue(advancedKey, JSON.stringify(next));
        if (!saved) setWarning("Browser storage is unavailable or full. New changes may not survive a reload.");
        return saved;
    }, []);
    const rate = useCallback((id: string, rating: Rating, review = false) => {
        const next = { ...ratingsRef.current, [id]: rating }; ratingsRef.current = next; setRatings(next);
        const saved = saveValue("questionRatings", JSON.stringify(next));
        const time = Date.now(); const date = dayKey(new Date(time));
        update(old => ({ ...old, reviews: { ...old.reviews, [id]: nextReview(old.reviews[id], rating, time) }, reviewActivity: review ? { ...old.reviewActivity, [date]: (old.reviewActivity[date] ?? 0) + 1 } : old.reviewActivity }));
        if (!saved) setWarning("Question ratings could not be saved. New changes may not survive a reload.");
        setNow(time);
    }, [update]);
    const finish = useCallback((session: Session) => { update(old => ({ ...old, sessions: [session, ...old.sessions.filter(s => s.id !== session.id)].slice(0, 500) })); }, [update]);
    function navigate(next?: Tab) {
        if (active && !window.confirm("Leave this active session? Its summary will be lost, but recorded ratings are kept.")) return;
        setActive(false);
        if (next) setTab(next); else onBack();
    }
    return <main className="dashboard advanced-page"><button onClick={() => navigate()}>← Back to Dashboard</button><h1>Advanced Preparation</h1><p>Timed interviews, review scheduling, plans and analytics.</p>
        <nav className="advanced-tabs" aria-label="Advanced preparation sections">{tabs.map(t => <button key={t} aria-current={tab === t ? "page" : undefined} className={tab === t ? "selected-rating" : ""} onClick={() => { if (t !== tab) navigate(t); }}>{t}</button>)}</nav>
        {warning && <p className="storage-warning" role="alert">{warning}</p>}
        {tab === "Mock Interview" && <MockInterview settings={data.settings} onRate={rate} onFinish={finish} onActive={setActive} />}
        {tab === "Due Review" && <ReviewQueue data={data} ratings={ratings} now={now} onRate={(id, rating) => rate(id, rating, true)} />}
        {tab === "Daily Plan" && <DailyPlan data={data} now={now} onToggle={id => { const today = dayKey(); update(old => { const tasks = old.plans[today] ?? []; return { ...old, plans: { ...old.plans, [today]: tasks.includes(id) ? tasks.filter(t => t !== id) : [...tasks, id] } }; }); }} />}
        {tab === "Analytics" && <Analytics data={data} learningModules={learningModules} ratings={ratings} now={now} />}
        {tab === "Settings" && <SettingsPanel settings={data.settings} onSave={settings => { update(old => ({ ...old, settings })); }} />}
    </main>;
}
