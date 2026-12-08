import { modules } from "../data/modules";
import type { LearningModule, StudyStatus } from "../types";

const validStatuses: StudyStatus[] = ["Not Studied", "Learning", "Need Practice", "Mastered"];

export function readModules(): LearningModule[] {
    const statuses = new Map<string, StudyStatus>();
    try {
        const saved: unknown = JSON.parse(localStorage.getItem("learningModules") || "[]");
        if (Array.isArray(saved)) {
            for (const module of saved) {
                if (!module || !Array.isArray(module.topics)) continue;
                for (const topic of module.topics) {
                    if (topic && typeof topic.id === "string" && validStatuses.includes(topic.status)) {
                        statuses.set(topic.id, topic.status);
                    }
                }
            }
        }
    } catch { /* Use curriculum defaults if storage is unavailable. */ }
    // Keep new curriculum content while restoring existing progress by stable ID.
    return modules.map(module => ({ ...module, topics: module.topics.map(topic => ({
        ...topic, status: statuses.get(topic.id) ?? topic.status
    })) }));
}

export function readNotes(): Record<string, string> {
    try {
        const saved: unknown = JSON.parse(localStorage.getItem("lessonNotes") || "{}");
        if (!saved || typeof saved !== "object" || Array.isArray(saved)) return {};
        return Object.fromEntries(Object.entries(saved).filter(([id, value]) =>
            modules.some(module => module.topics.some(topic => topic.id === id)) && typeof value === "string"
        )) as Record<string, string>;
    } catch { return {}; }
}

export function readLastLesson(): string | null {
    try { return localStorage.getItem("lastVisitedLesson"); }
    catch { return null; }
}

export function saveValue(key: string, value: string): boolean {
    try { localStorage.setItem(key, value); return true; }
    catch { return false; }
}
