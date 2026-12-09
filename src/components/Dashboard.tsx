import type { LearningModule } from "../types";

interface DashboardProps {
    modules: LearningModule[];
    onSelectModule: (id: string) => void;
    onOpenQuestions: () => void;
    onOpenCoding: () => void;
    onOpenAdvanced: () => void;
    onOpenFullStack: () => void;
    onOpenProfessional: () => void;
    resumeTitle?: string;
    resumeModuleTitle?: string;
    hasHistory: boolean;
    onContinue: () => void;
}

export default function Dashboard({ modules, onSelectModule, onOpenQuestions, onOpenCoding, onOpenAdvanced, onOpenProfessional, onOpenFullStack,
    resumeTitle, resumeModuleTitle, hasHistory, onContinue }: DashboardProps) {
    const allTopics = modules.flatMap(module => module.topics);
    const masteredTopics = allTopics.filter(topic => topic.status === "Mastered").length;
    const totalTopics = allTopics.length;
    const progress = totalTopics ? Math.round(masteredTopics / totalTopics * 100) : 0;

    return <main className="dashboard">
        <h1>Interview Hub</h1>
        <p>Prepare. Practice. Improve.</p>
        <div className="stats">
            <div className="card"><p>Overall Progress</p><h2>{progress}%</h2></div>
            <div className="card"><p>Mastered Topics</p><h2>{masteredTopics}/{totalTopics}</h2></div>
            <div className="card"><p>Learning Modules</p><h2>{modules.length}</h2></div>
        </div>
        {resumeTitle && <div className="card practice-banner continue-banner">
            <div><p className="eyebrow">{hasHistory ? "PICK UP WHERE YOU LEFT OFF" : "YOUR FIRST LESSON"}</p>
                <h2>{resumeTitle}</h2><p>{resumeModuleTitle}</p></div>
            <button className="primary-button" onClick={onContinue}>
                {hasHistory ? "Continue Learning →" : "Start Learning →"}
            </button>
        </div>}
        <div className="card practice-banner">
            <div><h2>Interview Practice</h2><p>Test your knowledge with interview questions.</p></div>
            <button className="primary-button" onClick={onOpenQuestions}>Start Practice →</button>
        </div>
        <div className="card practice-banner coding-banner">
            <div><h2>Coding Practice</h2><p>100 challenges · TypeScript, Java, SQL, Playwright and API Testing</p></div>
            <button className="primary-button" onClick={onOpenCoding}>Start Coding →</button>
        </div>
        <div className="card practice-banner advanced-banner">
            <div><h2>Advanced Preparation</h2><p>Mock interviews · due reviews · daily plans · analytics · backup</p></div>
            <button className="primary-button" onClick={onOpenAdvanced}>Open Advanced Hub →</button>
        </div>
        <div className="card practice-banner professional-banner">
            <div><p className="eyebrow">NEW · V2.0</p><h2>Professional Interview Studio</h2><p>Flashcards · ISTQB exams · STAR stories · project portfolio · readiness · search · themes</p></div>
            <button className="primary-button" onClick={onOpenProfessional}>Open Studio →</button>
        </div>
        <div className="card practice-banner v3-banner"><div><p className="eyebrow">NEW · V3.0</p><h2>Career & Full-stack Lab</h2><p>Job tracker · CV match · AI coach · voice rehearsal · live coding · cloud account</p></div><button className="primary-button" onClick={onOpenFullStack}>Open Career & Full-stack Lab →</button></div>
        <h2>Learning Roadmap</h2>
        <div className="modules">
            {modules.map(module => {
                const completed = module.topics.filter(topic => topic.status === "Mastered").length;
                const percentage = module.topics.length ? Math.round(completed / module.topics.length * 100) : 0;
                return <button key={module.id} className="module-card" onClick={() => onSelectModule(module.id)}>
                    <h3>{module.title}</h3><p>{completed}/{module.topics.length} topics mastered</p>
                    <progress aria-label={`${module.title} progress`} value={percentage} max={100} />
                    <span>{percentage}%</span>
                </button>;
            })}
        </div>
        <details className="card install-help">
            <summary>Install Interview Hub on your phone</summary>
            <p>On iPhone, open the published HTTPS website in Safari, select Share, then Add to Home Screen. On Android or desktop, use the browser's install option when available.</p>
            <p>Open the installed app online once and allow the offline cache to finish. Progress and notes stay in this browser or app; optional manual cloud sync is available in Career & Full-stack Lab.</p>
        </details>
    </main>;
}
