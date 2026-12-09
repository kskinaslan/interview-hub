import { careerKey, validCareer } from "./career";
import { professionalKey, validProfessional } from "./professionalStudy";
import type { InterviewQuestion, PracticeStatus } from "../types";

export type Rating = PracticeStatus;
export type Review = { due: number; interval: number; reviews: number };
export type Session = { id: string; at: number; total: number; attempted: number; confident: number; elapsed: number; timedOut: boolean };
export type Settings = { questionCount: number; minutes: number; lessons: number; questions: number; coding: number };
export type AdvancedData = { reviews: Record<string, Review>; sessions: Session[]; plans: Record<string, string[]>; settings: Settings; reviewActivity: Record<string, number> };
export const advancedKey = "interviewHub.advanced.v1";
export const ratingOptions: Rating[] = ["Need Practice", "Learning", "Confident"];
export const defaultSettings: Settings = { questionCount: 5, minutes: 10, lessons: 2, questions: 10, coding: 1 };
export const planIds = ["lessons", "questions", "coding", "review", "mock"];
export const backupKeys = ["learningModules", "lessonNotes", "lastVisitedLesson", "questionRatings", "questionBookmarks", "codingPractice.v1", advancedKey, professionalKey, careerKey] as const;
type BackupKey = typeof backupKeys[number];
export type Backup = { app: "Interview Hub"; version: 1; exportedAt: string; data: Record<BackupKey, string | null> };

export function isRecord(value: unknown): value is Record<string, unknown> {
    return value !== null && typeof value === "object" && !Array.isArray(value);
}
function integer(value: unknown, min: number, max: number): value is number {
    return typeof value === "number" && Number.isInteger(value) && value >= min && value <= max;
}
function validId(value: string) { return /^[A-Za-z0-9_-]{1,80}$/.test(value) && !["__proto__", "constructor", "prototype"].includes(value); }
function validMap(value: unknown, predicate: (value: unknown) => boolean): boolean {
    return isRecord(value) && Object.entries(value).every(([key, item]) => validId(key) && predicate(item));
}
function validReview(value: unknown): boolean {
    return isRecord(value) && integer(value.due, 0, 8640000000000000) && integer(value.interval, 0, 30) && integer(value.reviews, 1, Number.MAX_SAFE_INTEGER);
}
function validSession(value: unknown): boolean {
    return isRecord(value) && typeof value.id === "string" && validId(value.id) && integer(value.at, 0, 8640000000000000) && integer(value.total, 1, 30) && integer(value.attempted, 0, value.total) && integer(value.confident, 0, value.attempted) && integer(value.elapsed, 0, 86400) && typeof value.timedOut === "boolean";
}
export function validSettings(value: unknown): value is Settings {
    return isRecord(value) && integer(value.questionCount, 1, 30) && integer(value.minutes, 1, 60) && integer(value.lessons, 1, 20) && integer(value.questions, 1, 100) && integer(value.coding, 1, 20);
}
function validDateKey(key: string) { return /^\d{4}-\d{2}-\d{2}$/.test(key); }
function validAdvanced(value: unknown): value is AdvancedData {
    return isRecord(value) && validMap(value.reviews, validReview) && Array.isArray(value.sessions) && value.sessions.length <= 500 && value.sessions.every(validSession) && isRecord(value.plans) && Object.entries(value.plans).every(([key, item]) => validDateKey(key) && Array.isArray(item) && item.every(id => typeof id === "string" && planIds.includes(id))) && validSettings(value.settings) && isRecord(value.reviewActivity) && Object.entries(value.reviewActivity).every(([key, item]) => validDateKey(key) && integer(item, 0, Number.MAX_SAFE_INTEGER));
}
export function emptyAdvanced(): AdvancedData { return { reviews: {}, sessions: [], plans: {}, settings: { ...defaultSettings }, reviewActivity: {} }; }
export function readAdvanced(): AdvancedData {
    try { const value: unknown = JSON.parse(localStorage.getItem(advancedKey) || "null"); return validAdvanced(value) ? value : emptyAdvanced(); } catch { return emptyAdvanced(); }
}
export function readRecord<T>(key: string): Record<string, T> {
    try { const value: unknown = JSON.parse(localStorage.getItem(key) || "{}"); return isRecord(value) ? value as Record<string, T> : {}; } catch { return {}; }
}
export function readRatings(): Record<string, Rating> {
    return Object.fromEntries(Object.entries(readRecord<Rating>("questionRatings")).filter(([id, rating]) => validId(id) && ratingOptions.includes(rating)));
}
export function dayKey(date = new Date()): string {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
export function nextReview(previous: Review | undefined, rating: Rating, now = Date.now()): Review {
    const interval = rating === "Need Practice" ? 0 : rating === "Learning" ? 1 : Math.min(30, Math.max(3, (previous?.interval ?? 0) * 2));
    const due = interval === 0 ? now + 10 * 60_000 : now + interval * 86_400_000;
    return { due, interval, reviews: (previous?.reviews ?? 0) + 1 };
}
export function dueQuestions(questions: InterviewQuestion[], reviews: AdvancedData["reviews"], ratings: Record<string, Rating>, now = Date.now()): InterviewQuestion[] {
    return questions.filter(q => reviews[q.id] ? reviews[q.id].due <= now : ratings[q.id] === "Need Practice" || ratings[q.id] === "Learning")
        .sort((a, b) => (reviews[a.id]?.due ?? 0) - (reviews[b.id]?.due ?? 0));
}
export function sampleQuestions<T>(items: T[], count: number, random = Math.random): T[] {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result.slice(0, Math.max(0, count));
}
export function secondsRemaining(deadline: number, now = Date.now()): number { return Math.max(0, Math.ceil((deadline - now) / 1000)); }

function validateStored(key: BackupKey, raw: string | null): boolean {
    if (raw === null) return true;
    if (key === "lastVisitedLesson") return validId(raw);
    let value: unknown;
    try { value = JSON.parse(raw); } catch { return false; }
    switch (key) {
        case "learningModules": return Array.isArray(value) && value.every(module => isRecord(module) && typeof module.id === "string" && Array.isArray(module.topics) && module.topics.every(topic => isRecord(topic) && typeof topic.id === "string" && validId(topic.id) && typeof topic.status === "string" && ["Not Studied", "Learning", "Need Practice", "Mastered"].includes(topic.status)));
        case "lessonNotes": return validMap(value, item => typeof item === "string");
        case "questionRatings": return validMap(value, item => ratingOptions.includes(item as Rating));
        case "questionBookmarks": return Array.isArray(value) && value.every(id => typeof id === "string" && validId(id));
        case "codingPractice.v1": return validMap(value, item => isRecord(item) && typeof item.draft === "string" && typeof item.status === "string" && ["Not Started", "In Progress", "Solved", "Need Review"].includes(item.status));
        case advancedKey: return validAdvanced(value);
        case professionalKey: return validProfessional(value);
        case careerKey: return validCareer(value);
        default: return false;
    }
}
export function createBackup(storage: Storage = localStorage): Backup {
    const data = Object.fromEntries(backupKeys.map(key => [key, storage.getItem(key)])) as Backup["data"];
    return { app: "Interview Hub", version: 1, exportedAt: new Date().toISOString(), data };
}
export function parseBackup(text: string): Backup {
    if (text.length > 5_000_000) throw new Error("Backup is too large (5 MB limit).");
    const value: unknown = JSON.parse(text);
    if (!isRecord(value) || value.app !== "Interview Hub" || value.version !== 1 || typeof value.exportedAt !== "string" || !isRecord(value.data)) throw new Error("Invalid Interview Hub backup.");
    const data = value.data;
    if (Object.keys(data).some(key => !backupKeys.includes(key as BackupKey))) throw new Error("Unexpected storage key.");
    for (const key of backupKeys) {
        if ((key === professionalKey || key === careerKey) && !(key in data)) continue; // Legacy v1.3 backup: preserve new studio data.
        const raw = data[key];
        if (raw !== null && typeof raw !== "string") throw new Error(`Missing or invalid ${key}.`);
        if (typeof raw === "string" && !validateStored(key, raw)) throw new Error(`Invalid data for ${key}.`);
    }
    return value as unknown as Backup;
}
export function restoreBackup(backup: Backup, storage: Storage = localStorage) {
    const checked = parseBackup(JSON.stringify(backup));
    const previous = createBackup(storage).data;
    try {
        for (const key of backupKeys) {
            if ((key === professionalKey || key === careerKey) && !(key in checked.data)) continue;
            const value = checked.data[key];
            if (value === null) storage.removeItem(key); else storage.setItem(key, value);
        }
    } catch {
        try { for (const key of backupKeys) { const value = previous[key]; if (value === null) storage.removeItem(key); else storage.setItem(key, value); } }
        catch { throw new Error("Restore failed; rollback was incomplete. Restore your previously exported backup if possible."); }
        throw new Error("Restore failed. Previous data was restored.");
    }
}

