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
export interface LessonContent {
    topicId: string;
    concept: string;
    keyPoints: string[];
    explanation: string;
    example: string;
    interviewAnswer: string;
    projectExperience: string;
    turkishExplanation: string;
    practiceQuestions: string[];
}
export type Difficulty = "Easy" | "Medium" | "Hard";

export type PracticeStatus =
    | "Need Practice"
    | "Learning"
    | "Confident";

export interface InterviewQuestion {
    id: string;
    moduleId: string;
    topicId: string;
    question: string;
    answer: string;
    difficulty: Difficulty;
}