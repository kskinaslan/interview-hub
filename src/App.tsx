import { useState, useEffect } from "react";
import FullStackHub from "./components/FullStackHub";
import type { CloudSession } from "./services/cloud";
import ProfessionalHub from "./components/ProfessionalHub";
import { readProfessional, professionalKey } from "./services/professionalStudy";
import type { ProfessionalData } from "./services/professionalStudy";
import Dashboard from "./components/Dashboard";
import Lesson from "./components/Lesson";
import QuestionBank from "./components/QuestionBank";
import CodingPractice from "./components/CodingPractice";
import AdvancedHub from "./components/AdvancedHub";
import { readModules, readNotes, readLastLesson, saveValue } from "./services/studyStorage";
import type { StudyStatus } from "./types";

export default function App() {
    const [learningModules, setLearningModules] = useState(readModules);
    const [notes, setNotes] = useState(readNotes);
    const [lastLesson, setLastLesson] = useState(readLastLesson);
    const [selectedModule, setSelectedModule] = useState<string | null>(null);
    const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
    const [practiceMode, setPracticeMode] = useState(false);
    const [codingMode, setCodingMode] = useState(false);
    const [fullStackMode, setFullStackMode] = useState(false);
    const [cloudSession, setCloudSession] = useState<CloudSession | null>(null);
    const [professionalMode, setProfessionalMode] = useState(false);
    const [professional, setProfessional] = useState(readProfessional);
    useEffect(() => { document.documentElement.dataset.theme = professional.theme; }, [professional.theme]);
    function updateProfessional(data: ProfessionalData) {
        if (!saveValue(professionalKey, JSON.stringify(data))) return false;
        setProfessional(data); return true;
    }
    const [advancedMode, setAdvancedMode] = useState(false);
    const [storageError, setStorageError] = useState("");

    const activeModule = learningModules.find(module => module.id === selectedModule);
    const activeTopic = activeModule?.topics.find(topic => topic.id === selectedTopic);
    const topicIndex = activeModule?.topics.findIndex(topic => topic.id === selectedTopic) ?? -1;
    const nextTopic = activeModule && topicIndex >= 0 ? activeModule.topics[topicIndex + 1] : undefined;
    const resumeModule = learningModules.find(module => module.topics.some(topic => topic.id === lastLesson))
        ?? learningModules.find(module => module.topics.length > 0);
    const resumeTopic = resumeModule?.topics.find(topic => topic.id === lastLesson) ?? resumeModule?.topics[0];

    function home() {
        setFullStackMode(false);
        setPracticeMode(false);
        setCodingMode(false);
        setAdvancedMode(false);
        setProfessionalMode(false);
        setSelectedTopic(null);
        setSelectedModule(null);
        window.scrollTo(0, 0);
    }

    function openLesson(moduleId: string, topicId: string) {
        setSelectedModule(moduleId);
        setSelectedTopic(topicId);
        setLastLesson(topicId);
        if (!saveValue("lastVisitedLesson", topicId)) {
            setStorageError("Last lesson could not be saved to this browser.");
        }
        window.scrollTo(0, 0);
    }

    function updateStatus(topicId: string, status: StudyStatus) {
        const updated = learningModules.map(module => ({ ...module, topics: module.topics.map(topic =>
            topic.id === topicId ? { ...topic, status } : topic
        ) }));
        if (!saveValue("learningModules", JSON.stringify(updated))) {
            setStorageError("Progress could not be saved. Check browser storage and try again.");
            return;
        }
        setLearningModules(updated);
        setStorageError("");
    }

    function saveNote(topicId: string, value: string): boolean {
        const updated = { ...notes };
        if (value.trim()) updated[topicId] = value;
        else delete updated[topicId];
        if (!saveValue("lessonNotes", JSON.stringify(updated))) return false;
        setNotes(updated);
        return true;
    }

    const error = storageError ? <p className="storage-warning" role="alert">{storageError}</p> : null;

    if (fullStackMode) return <FullStackHub onBack={home} session={cloudSession} onSession={setCloudSession} />;
    if (professionalMode) return <ProfessionalHub data={professional} onSave={updateProfessional} learningModules={learningModules} onBack={home} />;
    if (advancedMode) return <AdvancedHub learningModules={learningModules} onBack={home} />;
    if (codingMode) return <CodingPractice onBack={home} />;
    if (practiceMode) return <QuestionBank onBack={home} />;

    if (activeTopic && activeModule) return <>
        {error}
        <Lesson key={activeTopic.id} topic={activeTopic} hasNext={Boolean(nextTopic)}
            note={notes[activeTopic.id] ?? ""} onSaveNote={value => saveNote(activeTopic.id, value)}
            onBack={() => { setSelectedTopic(null); window.scrollTo(0, 0); }}
            onNext={() => { if (nextTopic) openLesson(activeModule.id, nextTopic.id); }}
            onStatusChange={updateStatus} />
    </>;

    if (activeModule) return <main className="dashboard">
        {error}
        <button onClick={home}>← Back to Dashboard</button>
        <h1>{activeModule.title}</h1>
        {activeModule.topics.map(topic => <div className="card topic" key={topic.id}>
            <div><h3>{topic.title}</h3><p>{topic.status}</p></div>
            <button className="primary-button" aria-label={`Open Lesson: ${topic.title}`}
                onClick={() => openLesson(activeModule.id, topic.id)}>Open Lesson →</button>
        </div>)}
    </main>;

    return <>
        {error}
        <Dashboard modules={learningModules}
            resumeTitle={resumeTopic?.title}
            resumeModuleTitle={resumeModule?.title}
            hasHistory={Boolean(lastLesson && resumeTopic?.id === lastLesson)}
            onContinue={() => { if (resumeModule && resumeTopic) openLesson(resumeModule.id, resumeTopic.id); }}
            onOpenFullStack={() => { setFullStackMode(true); window.scrollTo(0,0); }}
            onOpenProfessional={() => { setProfessionalMode(true); window.scrollTo(0,0); }}
            onOpenAdvanced={() => { setAdvancedMode(true); window.scrollTo(0, 0); }}
            onOpenCoding={() => { setCodingMode(true); window.scrollTo(0, 0); }}
            onOpenQuestions={() => { setPracticeMode(true); window.scrollTo(0, 0); }}
            onSelectModule={id => { setSelectedTopic(null); setSelectedModule(id); window.scrollTo(0, 0); }} />
    </>;
}
