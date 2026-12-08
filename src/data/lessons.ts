
import type { LessonContent } from "../types";

export const lessons: LessonContent[] = [
    {
        topicId: "M01-1",

        concept: "SDLC stands for Software Development Life Cycle. It is a structured process for developing and maintaining software.",

        keyPoints: [
            "Planning",
            "Requirement Analysis",
            "System Design",
            "Development",
            "Testing",
            "Deployment",
            "Maintenance"
        ],

        explanation: "SDLC helps teams organize development activities, manage risks, control costs and deliver quality software. QA contributes throughout the lifecycle.",

        example: "Developing a new limit-order feature in an online trading application, from requirements to production release.",

        interviewAnswer: "SDLC is a structured process that guides software development from planning to maintenance. As a QA engineer, I participate throughout the lifecycle to identify risks, validate requirements and ensure software quality.",

        projectExperience: "In my TD Active Trader project, I contributed to software quality by developing automated tests and validating trading application functionality. Add a specific release example from your experience.",

        turkishExplanation: "SDLC, yazılımın planlanmasından geliştirilmesine, yayınlanmasına ve bakımına kadar olan yaşam döngüsüdür.",

        practiceQuestions: [
            "What are the phases of SDLC?",
            "What is the role of QA in SDLC?",
            "What is the difference between SDLC and STLC?"
        ]
    },

    {
        topicId: "M01-2",

        concept: "STLC stands for Software Testing Life Cycle. It describes the activities involved in software testing.",

        keyPoints: [
            "Requirement Analysis",
            "Test Planning",
            "Test Design",
            "Test Environment Setup",
            "Test Execution",
            "Test Closure"
        ],

        explanation: "STLC organizes testing activities to identify defects, evaluate product quality and reduce release risks. These activities can overlap and repeat depending on the development methodology.",

        example: "Review login requirements, design test cases, prepare test data, execute tests, report defects and summarize the results.",

        interviewAnswer: "STLC is a structured testing process that covers requirement analysis, planning, test design, environment preparation, execution and closure. It helps ensure that testing is systematic and aligned with business requirements.",

        projectExperience: "I developed and executed automated tests using Selenium and Java. I also used SQL and API operations to support test data preparation.",

        turkishExplanation: "STLC, yazılım testlerinin analiz, planlama, tasarım, uygulama ve tamamlanma süreçlerini kapsar.",

        practiceQuestions: [
            "What are the phases of STLC?",
            "What happens during test planning?",
            "What is test closure?"
        ]
    },

    {
        topicId: "M01-3",

        concept: "Agile is an iterative and incremental approach to software development that emphasizes collaboration, feedback and adaptability.",

        keyPoints: [
            "Iterative development",
            "Incremental delivery",
            "Customer collaboration",
            "Continuous feedback",
            "Responding to change"
        ],

        explanation: "Instead of delivering the entire product at once, Agile teams deliver smaller increments and adapt their plans based on feedback.",

        example: "A team first delivers login functionality, then account management and later trading features.",

        interviewAnswer: "Agile is an iterative and incremental approach that allows teams to deliver value frequently, collaborate closely and respond to changing requirements.",

        projectExperience: "Describe how your automation work supported incremental delivery. Include sprint activities only if they reflect your actual experience.",

        turkishExplanation: "Agile, yazılımın küçük parçalar halinde geliştirilmesini, sürekli geri bildirim alınmasını ve değişikliklere uyum sağlanmasını temel alır.",

        practiceQuestions: [
            "What is Agile?",
            "What is the difference between Agile and Waterfall?",
            "How does QA contribute to Agile development?"
        ]
    },

    {
        topicId: "M01-4",

        concept: "Scrum is a lightweight framework that helps teams generate value through adaptive solutions to complex problems.",

        keyPoints: [
            "Product Owner",
            "Scrum Master",
            "Developers",
            "Sprint Planning",
            "Daily Scrum",
            "Sprint Review",
            "Sprint Retrospective"
        ],

        explanation: "Scrum organizes work into Sprints of one month or less. The Scrum Team works toward a Sprint Goal and creates a usable Increment.",

        example: "During a Sprint, a team develops and tests a new order submission feature.",

        interviewAnswer: "Scrum is an Agile framework that organizes work into Sprints. It defines three accountabilities, formal events and artifacts that support transparency, inspection and adaptation.",

        projectExperience: "Prepare an example of how you collaborated with developers, discussed testing progress and communicated defects during a Sprint, if applicable.",

        turkishExplanation: "Scrum, ekiplerin Sprint adı verilen zaman aralıklarında çalışmasını sağlayan bir Agile framework'tür.",

        practiceQuestions: [
            "What are the Scrum accountabilities?",
            "What happens during Sprint Planning?",
            "What is the difference between Sprint Review and Retrospective?"
        ]
    },

    {
        topicId: "M01-5",

        concept: "QA contributes to product quality through defect prevention, risk identification, testing and continuous improvement.",

        keyPoints: [
            "Requirement review",
            "Risk identification",
            "Test planning",
            "Test case design",
            "Manual and automated testing",
            "Defect reporting",
            "Regression testing"
        ],

        explanation: "QA is not limited to finding defects after development. It contributes early by reviewing requirements, identifying risks and improving testing processes.",

        example: "Before developing an order-entry feature, QA reviews acceptance criteria and identifies invalid quantities, prices and account conditions.",

        interviewAnswer: "As a QA engineer, my responsibilities include reviewing requirements, identifying risks, designing and executing tests, maintaining automation frameworks, reporting defects and supporting release quality.",

        projectExperience: "In my TD Active Trader project, I developed Selenium Java automation, used APIs and SQL to support testing, and worked with parallel test execution through Selenium Grid.",

        turkishExplanation: "QA, yalnızca hata bulmakla değil, hataları önlemek, kalite risklerini belirlemek ve yazılım kalitesini geliştirmekle de ilgilenir.",

        practiceQuestions: [
            "What are your responsibilities as a QA engineer?",
            "How do you identify quality risks?",
            "How do you decide which tests to automate?"
        ]
    }
];
