import type { LearningModule } from "../types";

interface DashboardProps {
    modules: LearningModule[];
    onSelectModule: (id: string) => void;
}

export default function Dashboard({
    modules,
    onSelectModule
}: DashboardProps) {

    const allTopics = modules.flatMap(
        module => module.topics
    );

    const masteredTopics = allTopics.filter(
        topic => topic.status === "Mastered"
    ).length;

    const totalTopics = allTopics.length;

    const progress = totalTopics === 0
        ? 0
        : Math.round(
            masteredTopics / totalTopics * 100
        );

    return (
        <main className="dashboard">

            <h1>Interview Hub</h1>
            <p>Prepare. Practice. Improve.</p>

            <div className="stats">

                <div className="card">
                    <p>Overall Progress</p>
                    <h2>{progress}%</h2>
                </div>

                <div className="card">
                    <p>Mastered Topics</p>
                    <h2>{masteredTopics}/{totalTopics}</h2>
                </div>

                <div className="card">
                    <p>Learning Modules</p>
                    <h2>{modules.length}</h2>
                </div>

            </div>

            <h2>Learning Roadmap</h2>

            <div className="modules">

                {modules.map(module => {

                    const completed = module.topics.filter(
                        topic => topic.status === "Mastered"
                    ).length;

                    const percentage = module.topics.length
                        ? Math.round(
                            completed / module.topics.length * 100
                        )
                        : 0;

                    return (
                        <button
                            key={module.id}
                            className="module-card"
                            onClick={() => onSelectModule(module.id)}
                        >
                            <h3>{module.title}</h3>

                            <p>
                                {completed}/{module.topics.length}
                                {" topics mastered"}
                            </p>

                            <progress
                                value={percentage}
                                max={100}
                            />

                            <span>{percentage}%</span>

                        </button>
                    );
                })}

            </div>

        </main>
    );
}