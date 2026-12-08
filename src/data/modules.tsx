import type { LearningModule } from "../types";

const createModule = (
    id: string,
    title: string,
    topics: string[]
): LearningModule => ({
    id,
    title,
    topics: topics.map((topic, index) => ({
        id: `${id}-${index + 1}`,
        title: topic,
        status: "Not Studied"
    }))
});

export const modules: LearningModule[] = [
    createModule("M01", "SDLC, STLC, Agile & Scrum", [
        "SDLC Phases",
        "STLC Phases",
        "Agile Methodology",
        "Scrum Roles and Events",
        "QA Responsibilities"
    ]),

    createModule("M02", "Software Testing & ISTQB", [
        "Testing Principles",
        "Testing Levels and Types",
        "Test Design Techniques",
        "Boundary Value Analysis",
        "Equivalence Partitioning",
        "Defect Management",
        "Risk-based Testing"
    ]),

    createModule("M03", "Automation Frameworks", [
        "Data-driven Framework",
        "BDD Framework",
        "Hybrid Framework",
        "Page Object Model",
        "Fixtures and Test Data",
        "Parallel Execution"
    ]),

    createModule("M04", "TypeScript & JavaScript", [
        "Variables and Data Types",
        "Functions",
        "Callbacks",
        "Closures",
        "Promises",
        "Async / Await",
        "OOP",
        "Arrays and Collections"
    ]),

    createModule("M05", "Playwright", [
        "Architecture",
        "Locators",
        "Assertions",
        "Auto-waiting",
        "Fixtures",
        "Configuration",
        "Network Interception",
        "Reporting"
    ]),

    createModule("M06", "Selenium & Java", [
        "Java Fundamentals",
        "WebDriver",
        "Waits",
        "TestNG",
        "Cucumber",
        "Selenium Grid"
    ]),

    createModule("M07", "API Testing", [
        "REST & SOAP",
        "HTTP Methods",
        "Status Codes",
        "Authentication",
        "Postman",
        "Rest Assured"
    ]),

    createModule("M08", "Database & SQL", [
        "CRUD",
        "Joins",
        "Subqueries",
        "CTE",
        "Aggregate Functions",
        "Database Testing"
    ]),

    createModule("M09", "DevOps & CI/CD", [
        "Git",
        "GitHub Actions",
        "Jenkins",
        "Docker",
        "Kubernetes Fundamentals"
    ]),

    createModule("M10", "Behavioral Interview", [
        "Tell Me About Yourself",
        "STAR Method",
        "Challenges",
        "Conflict Resolution",
        "Project Experience"
    ])
];