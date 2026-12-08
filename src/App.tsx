
import { useState, useEffect } from "react";
import QuestionBank from "./components/QuestionBank";

import Dashboard from "./components/Dashboard";
import Lesson from "./components/Lesson";

import { modules } from "./data/modules";

import type {
    StudyStatus,
    LearningModule
} from "./types";

export default function App() {

    const [learningModules, setLearningModules] =
        useState<LearningModule[]>(() => {
            try {
                const saved = localStorage.getItem("learningModules");

                return saved ? JSON.parse(saved) : modules;
            } catch {
                return modules;
            }
        });

    const [selectedModule, setSelectedModule] =
        useState<string | null>(null);
    
    const [practiceMode, setPracticeMode] = useState(false);    

    const [selectedTopic, setSelectedTopic] =
        useState<string | null>(null);

    useEffect(() => {
        localStorage.setItem(
            "learningModules",
            JSON.stringify(learningModules)
        );
    }, [learningModules]);

    function updateStatus(
        topicId: string,
        status: StudyStatus
    ) {
        setLearningModules(previous =>
            previous.map(module => ({
                ...module,
                topics: module.topics.map(topic =>
                    topic.id === topicId
                        ? { ...topic, status }
                        : topic
                )
            }))
        );
    }

    const activeModule = learningModules.find(
        module => module.id === selectedModule
    );

    const activeTopic = activeModule?.topics.find(
        topic => topic.id === selectedTopic
    );

    const topicIndex = activeModule?.topics.findIndex(
        topic => topic.id === selectedTopic
    ) ?? -1;

    const nextTopic =
        activeModule && topicIndex >= 0
            ? activeModule.topics[topicIndex + 1]
            : undefined;

    function goToNextLesson() {
        if (nextTopic) {
            setSelectedTopic(nextTopic.id);
            window.scrollTo(0, 0);
        }
    }

    if (practiceMode) {
    return (
        <QuestionBank
            onBack={() => setPracticeMode(false)}
        />
    );
}

    if (activeTopic) {
        return (
            <Lesson
                key={activeTopic.id}
                topic={activeTopic}
                hasNext={Boolean(nextTopic)}
                onBack={() => setSelectedTopic(null)}
                onNext={goToNextLesson}
                onStatusChange={updateStatus}
            />
        );
    }

    if (activeModule) {
        return (
            <main className="dashboard">

                <button onClick={() => {
                    setSelectedTopic(null);
                    setSelectedModule(null);
                }}>
                    ← Back to Dashboard
                </button>

                <h1>{activeModule.title}</h1>

                {activeModule.topics.map(topic => (
                    <div
                        className="card topic"
                        key={topic.id}
                    >
                        <div>
                            <h3>{topic.title}</h3>
                            <p>{topic.status}</p>
                        </div>

                        <button
                            className="primary-button"
                            onClick={() =>
                                setSelectedTopic(topic.id)
                            }
                        >
                            Open Lesson →
                        </button>

                    </div>
                ))}

            </main>
        );
    }

return (
    <Dashboard
        modules={learningModules}
        onOpenQuestions={() => setPracticeMode(true)}
        onSelectModule={id => {
            setSelectedTopic(null);
            setSelectedModule(id);
        }}
    />
);
}
