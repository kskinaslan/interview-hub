export type StudyStatus =
    | "Not Studied"
    | "Learning"
    | "Need Practice"
    | "Mastered";

export interface Topic {
    id: string;
    title: string;
    status: StudyStatus;
}

export interface LearningModule {
    id: string;
    title: string;
    topics: Topic[];
}