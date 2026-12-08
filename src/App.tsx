import { useState, useEffect } from "react";
import Dashboard from "./components/Dashboard";
import { modules } from "./data/modules";
import type { StudyStatus, LearningModule } from "./types";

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

    if (activeModule) {
        return (
            <main className="dashboard">

                <button onClick={() => setSelectedModule(null)}>
                    ← Back to Dashboard
                </button>

                <h1>{activeModule.title}</h1>

                {activeModule.topics.map(topic => (
                    <div className="card topic" key={topic.id}>

                        <h3>{topic.title}</h3>

                        <select
                            aria-label={`Status for ${topic.title}`}
                            value={topic.status}
                            onChange={event =>
                                updateStatus(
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

                    </div>
                ))}

            </main>
        );
    }

    return (
        <Dashboard
            modules={learningModules}
            onSelectModule={setSelectedModule}
        />
    );
}