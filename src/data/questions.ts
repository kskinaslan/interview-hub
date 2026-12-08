
import type { InterviewQuestion } from "../types";

export const questions: InterviewQuestion[] = [
    {
        id: "Q001",
        moduleId: "M01",
        topicId: "M01-1",
        difficulty: "Easy",
        question: "What is SDLC?",
        answer: "SDLC stands for Software Development Life Cycle. It is a structured process that guides software development from planning through deployment and maintenance."
    },
    {
        id: "Q002",
        moduleId: "M01",
        topicId: "M01-1",
        difficulty: "Easy",
        question: "What are the phases of SDLC?",
        answer: "Common SDLC phases include planning, requirement analysis, design, development, testing, deployment and maintenance."
    },
    {
        id: "Q003",
        moduleId: "M01",
        topicId: "M01-1",
        difficulty: "Medium",
        question: "What is the role of QA in SDLC?",
        answer: "QA contributes throughout the lifecycle by reviewing requirements, identifying risks, designing tests, validating functionality and supporting release quality."
    },
    {
        id: "Q004",
        moduleId: "M01",
        topicId: "M01-2",
        difficulty: "Easy",
        question: "What is STLC?",
        answer: "STLC stands for Software Testing Life Cycle. It describes the activities involved in planning, designing, executing and completing software testing."
    },
    {
        id: "Q005",
        moduleId: "M01",
        topicId: "M01-2",
        difficulty: "Medium",
        question: "What is the difference between SDLC and STLC?",
        answer: "SDLC covers the entire software development lifecycle, while STLC focuses specifically on software testing activities within that lifecycle."
    },
    {
        id: "Q006",
        moduleId: "M01",
        topicId: "M01-2",
        difficulty: "Medium",
        question: "What happens during test planning?",
        answer: "During test planning, we define testing objectives, scope, resources, schedule, risks, testing approach and completion criteria."
    },
    {
        id: "Q007",
        moduleId: "M01",
        topicId: "M01-3",
        difficulty: "Easy",
        question: "What is Agile?",
        answer: "Agile is an iterative and incremental approach to software development that emphasizes collaboration, frequent delivery, continuous feedback and adaptability."
    },
    {
        id: "Q008",
        moduleId: "M01",
        topicId: "M01-3",
        difficulty: "Medium",
        question: "What is the difference between Agile and Waterfall?",
        answer: "Waterfall typically follows sequential development phases, while Agile emphasizes iterative development, incremental delivery and adaptation based on feedback."
    },
    {
        id: "Q009",
        moduleId: "M01",
        topicId: "M01-3",
        difficulty: "Medium",
        question: "How does QA contribute to Agile development?",
        answer: "QA collaborates with developers and stakeholders, reviews acceptance criteria, identifies risks, performs testing and provides continuous feedback throughout development."
    },
    {
        id: "Q010",
        moduleId: "M01",
        topicId: "M01-4",
        difficulty: "Easy",
        question: "What are the three Scrum accountabilities?",
        answer: "The three Scrum accountabilities are Product Owner, Scrum Master and Developers. Together they form the Scrum Team."
    },
    {
        id: "Q011",
        moduleId: "M01",
        topicId: "M01-4",
        difficulty: "Medium",
        question: "What happens during Sprint Planning?",
        answer: "The Scrum Team establishes why the Sprint is valuable, determines what can be completed and plans how to deliver the selected work."
    },
    {
        id: "Q012",
        moduleId: "M01",
        topicId: "M01-4",
        difficulty: "Medium",
        question: "What is the difference between Sprint Review and Sprint Retrospective?",
        answer: "The Sprint Review focuses on inspecting the Sprint outcome and discussing future adaptations. The Sprint Retrospective focuses on improving team effectiveness and quality."
    },
    {
        id: "Q013",
        moduleId: "M01",
        topicId: "M01-5",
        difficulty: "Medium",
        question: "What are your responsibilities as a QA engineer?",
        answer: "My responsibilities include reviewing requirements, identifying quality risks, designing and executing tests, maintaining automation frameworks, reporting defects and supporting releases."
    },
    {
        id: "Q014",
        moduleId: "M01",
        topicId: "M01-5",
        difficulty: "Hard",
        question: "How do you decide which test cases to automate?",
        answer: "I prioritize repeatable, stable, business-critical and high-risk scenarios. I also consider execution frequency, automation feasibility, maintenance effort and expected return on investment."
    },
    {
        id: "Q015",
        moduleId: "M01",
        topicId: "M01-5",
        difficulty: "Hard",
        question: "What would you do if you discovered a critical defect before a production release?",
        answer: "I would reproduce the defect, collect evidence, assess its business impact, communicate the risk to stakeholders and support an informed release decision. After the fix, I would retest and perform relevant regression testing."
    }
];
