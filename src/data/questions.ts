import type { InterviewQuestion } from "../types";

// Interview Hub curriculum v1.1; preserve existing IDs when extending.
export const questions: InterviewQuestion[] = [
    {
        "id": "Q001",
        "moduleId": "M01",
        "topicId": "M01-1",
        "question": "What is SDLC?",
        "answer": "SDLC stands for Software Development Life Cycle. It is a structured process that guides software development from planning through deployment and maintenance.",
        "difficulty": "Easy"
    },
    {
        "id": "Q002",
        "moduleId": "M01",
        "topicId": "M01-1",
        "question": "What are the phases of SDLC?",
        "answer": "Common SDLC phases include planning, requirement analysis, design, development, testing, deployment and maintenance.",
        "difficulty": "Easy"
    },
    {
        "id": "Q003",
        "moduleId": "M01",
        "topicId": "M01-1",
        "question": "What is the role of QA in SDLC?",
        "answer": "QA contributes throughout the lifecycle by reviewing requirements, identifying risks, designing tests, validating functionality and supporting release quality.",
        "difficulty": "Medium"
    },
    {
        "id": "Q004",
        "moduleId": "M01",
        "topicId": "M01-2",
        "question": "What is STLC?",
        "answer": "STLC stands for Software Testing Life Cycle. It describes the activities involved in planning, designing, executing and completing software testing.",
        "difficulty": "Easy"
    },
    {
        "id": "Q005",
        "moduleId": "M01",
        "topicId": "M01-2",
        "question": "What is the difference between SDLC and STLC?",
        "answer": "SDLC covers the entire software development lifecycle, while STLC focuses specifically on software testing activities within that lifecycle.",
        "difficulty": "Medium"
    },
    {
        "id": "Q006",
        "moduleId": "M01",
        "topicId": "M01-2",
        "question": "What happens during test planning?",
        "answer": "During test planning, we define testing objectives, scope, resources, schedule, risks, testing approach and completion criteria.",
        "difficulty": "Medium"
    },
    {
        "id": "Q007",
        "moduleId": "M01",
        "topicId": "M01-3",
        "question": "What is Agile?",
        "answer": "Agile is an iterative and incremental approach to software development that emphasizes collaboration, frequent delivery, continuous feedback and adaptability.",
        "difficulty": "Easy"
    },
    {
        "id": "Q008",
        "moduleId": "M01",
        "topicId": "M01-3",
        "question": "What is the difference between Agile and Waterfall?",
        "answer": "Waterfall typically follows sequential development phases, while Agile emphasizes iterative development, incremental delivery and adaptation based on feedback.",
        "difficulty": "Medium"
    },
    {
        "id": "Q009",
        "moduleId": "M01",
        "topicId": "M01-3",
        "question": "How does QA contribute to Agile development?",
        "answer": "QA collaborates with developers and stakeholders, reviews acceptance criteria, identifies risks, performs testing and provides continuous feedback throughout development.",
        "difficulty": "Medium"
    },
    {
        "id": "Q010",
        "moduleId": "M01",
        "topicId": "M01-4",
        "question": "What are the three Scrum accountabilities?",
        "answer": "The three Scrum accountabilities are Product Owner, Scrum Master and Developers. Together they form the Scrum Team.",
        "difficulty": "Easy"
    },
    {
        "id": "Q011",
        "moduleId": "M01",
        "topicId": "M01-4",
        "question": "What happens during Sprint Planning?",
        "answer": "The Scrum Team establishes why the Sprint is valuable, determines what can be completed and plans how to deliver the selected work.",
        "difficulty": "Medium"
    },
    {
        "id": "Q012",
        "moduleId": "M01",
        "topicId": "M01-4",
        "question": "What is the difference between Sprint Review and Sprint Retrospective?",
        "answer": "The Sprint Review focuses on inspecting the Sprint outcome and discussing future adaptations. The Sprint Retrospective focuses on improving team effectiveness and quality.",
        "difficulty": "Medium"
    },
    {
        "id": "Q013",
        "moduleId": "M01",
        "topicId": "M01-5",
        "question": "What are your responsibilities as a QA engineer?",
        "answer": "My responsibilities include reviewing requirements, identifying quality risks, designing and executing tests, maintaining automation frameworks, reporting defects and supporting releases.",
        "difficulty": "Medium"
    },
    {
        "id": "Q014",
        "moduleId": "M01",
        "topicId": "M01-5",
        "question": "How do you decide which test cases to automate?",
        "answer": "I prioritize repeatable, stable, business-critical and high-risk scenarios. I also consider execution frequency, automation feasibility, maintenance effort and expected return on investment.",
        "difficulty": "Hard"
    },
    {
        "id": "Q015",
        "moduleId": "M01",
        "topicId": "M01-5",
        "question": "What would you do if you discovered a critical defect before a production release?",
        "answer": "I would reproduce the defect, collect evidence, assess its business impact, communicate the risk to stakeholders and support an informed release decision. After the fix, I would retest and perform relevant regression testing.",
        "difficulty": "Hard"
    },
    {
        "id": "Q016",
        "moduleId": "M01",
        "topicId": "M01-1",
        "question": "How do you approach unclear requirements?",
        "answer": "Clarify expected behavior and edge cases with stakeholders before committing to tests.",
        "difficulty": "Easy"
    },
    {
        "id": "Q017",
        "moduleId": "M01",
        "topicId": "M01-1",
        "question": "What is shift-left testing?",
        "answer": "Start quality activities early, such as reviewing requirements before implementation.",
        "difficulty": "Medium"
    },
    {
        "id": "Q018",
        "moduleId": "M01",
        "topicId": "M01-1",
        "question": "What is the role of QA after deployment?",
        "answer": "Monitor quality signals, investigate reported defects and feed lessons into future testing.",
        "difficulty": "Medium"
    },
    {
        "id": "Q019",
        "moduleId": "M01",
        "topicId": "M01-1",
        "question": "Why review acceptance criteria before coding?",
        "answer": "It exposes ambiguous expectations and reduces expensive rework.",
        "difficulty": "Hard"
    },
    {
        "id": "Q020",
        "moduleId": "M01",
        "topicId": "M01-1",
        "question": "What is the difference between verification and validation?",
        "answer": "Verification checks conformity to specified requirements; validation checks whether the product meets intended user needs.",
        "difficulty": "Hard"
    },
    {
        "id": "Q021",
        "moduleId": "M01",
        "topicId": "M01-2",
        "question": "What is test analysis?",
        "answer": "Identify and prioritize what must be tested using the test basis and risks.",
        "difficulty": "Easy"
    },
    {
        "id": "Q022",
        "moduleId": "M01",
        "topicId": "M01-2",
        "question": "What is test design?",
        "answer": "Translate test conditions into test cases and coverage items, including expected outcomes.",
        "difficulty": "Medium"
    },
    {
        "id": "Q023",
        "moduleId": "M01",
        "topicId": "M01-2",
        "question": "What is test implementation?",
        "answer": "Prepare executable procedures, data, suites and the required environment.",
        "difficulty": "Medium"
    },
    {
        "id": "Q024",
        "moduleId": "M01",
        "topicId": "M01-2",
        "question": "What is test completion?",
        "answer": "Summarize outcomes, archive useful testware and communicate remaining risks.",
        "difficulty": "Hard"
    },
    {
        "id": "Q025",
        "moduleId": "M01",
        "topicId": "M01-2",
        "question": "How do monitoring and control differ?",
        "answer": "Monitoring compares progress against plans; control takes corrective actions when needed.",
        "difficulty": "Hard"
    },
    {
        "id": "Q026",
        "moduleId": "M01",
        "topicId": "M01-3",
        "question": "What is an increment?",
        "answer": "An integrated piece of working product that adds usable value.",
        "difficulty": "Easy"
    },
    {
        "id": "Q027",
        "moduleId": "M01",
        "topicId": "M01-3",
        "question": "How do you handle changing requirements in Agile?",
        "answer": "Discuss priority and impact with the team, update the backlog and adapt tests.",
        "difficulty": "Medium"
    },
    {
        "id": "Q028",
        "moduleId": "M01",
        "topicId": "M01-3",
        "question": "What makes continuous feedback useful?",
        "answer": "It reveals mismatched expectations early and helps prioritize improvements.",
        "difficulty": "Medium"
    },
    {
        "id": "Q029",
        "moduleId": "M01",
        "topicId": "M01-3",
        "question": "Is Agile the same as Scrum?",
        "answer": "No. Agile is a broader set of values and principles; Scrum is one framework.",
        "difficulty": "Hard"
    },
    {
        "id": "Q030",
        "moduleId": "M01",
        "topicId": "M01-3",
        "question": "What does incremental delivery mean?",
        "answer": "Deliver useful portions of functionality rather than waiting for the entire product.",
        "difficulty": "Hard"
    },
    {
        "id": "Q031",
        "moduleId": "M01",
        "topicId": "M01-4",
        "question": "What is the purpose of the Daily Scrum?",
        "answer": "Developers inspect progress toward the Sprint Goal and adjust the plan for upcoming work.",
        "difficulty": "Easy"
    },
    {
        "id": "Q032",
        "moduleId": "M01",
        "topicId": "M01-4",
        "question": "What are the Scrum artifacts and commitments?",
        "answer": "Product Backlog with Product Goal, Sprint Backlog with Sprint Goal, and Increment with Definition of Done.",
        "difficulty": "Medium"
    },
    {
        "id": "Q033",
        "moduleId": "M01",
        "topicId": "M01-4",
        "question": "What does the Product Owner do?",
        "answer": "Maximizes product value and is accountable for effective Product Backlog management.",
        "difficulty": "Medium"
    },
    {
        "id": "Q034",
        "moduleId": "M01",
        "topicId": "M01-4",
        "question": "What does the Scrum Master do?",
        "answer": "Helps establish Scrum and improves Scrum Team effectiveness through coaching and facilitation.",
        "difficulty": "Hard"
    },
    {
        "id": "Q035",
        "moduleId": "M01",
        "topicId": "M01-4",
        "question": "Who owns quality in Scrum?",
        "answer": "The entire Scrum Team shares responsibility for producing a valuable, usable Increment.",
        "difficulty": "Hard"
    },
    {
        "id": "Q036",
        "moduleId": "M01",
        "topicId": "M01-5",
        "question": "How do you report a useful defect?",
        "answer": "Provide reproducible steps, expected and actual results, environment, evidence and impact.",
        "difficulty": "Easy"
    },
    {
        "id": "Q037",
        "moduleId": "M01",
        "topicId": "M01-5",
        "question": "How do you prioritize testing under time pressure?",
        "answer": "Cover critical user journeys and highest risks first, then communicate untested scope.",
        "difficulty": "Medium"
    },
    {
        "id": "Q038",
        "moduleId": "M01",
        "topicId": "M01-5",
        "question": "What is the difference between QA and testing?",
        "answer": "QA focuses on improving processes and preventing quality problems; testing evaluates work products and reveals defects.",
        "difficulty": "Medium"
    },
    {
        "id": "Q039",
        "moduleId": "M01",
        "topicId": "M01-5",
        "question": "How do you communicate release risk?",
        "answer": "Summarize coverage, failures, open defects and limitations so stakeholders can make informed decisions.",
        "difficulty": "Hard"
    },
    {
        "id": "Q040",
        "moduleId": "M01",
        "topicId": "M01-5",
        "question": "What is a test oracle?",
        "answer": "A source used to determine expected behavior, such as requirements, a reference system or a calculation.",
        "difficulty": "Hard"
    },
    {
        "id": "Q041",
        "moduleId": "M02",
        "topicId": "M02-1",
        "question": "Can testing prove software is defect-free?",
        "answer": "No. Passing tests only provide evidence for the conditions and coverage tested.",
        "difficulty": "Easy"
    },
    {
        "id": "Q042",
        "moduleId": "M02",
        "topicId": "M02-1",
        "question": "Why is exhaustive testing impractical?",
        "answer": "Most nontrivial systems have too many input combinations, states and paths to test completely.",
        "difficulty": "Medium"
    },
    {
        "id": "Q043",
        "moduleId": "M02",
        "topicId": "M02-1",
        "question": "What is defect clustering?",
        "answer": "A relatively small portion of components often contains a disproportionate number of defects.",
        "difficulty": "Medium"
    },
    {
        "id": "Q044",
        "moduleId": "M02",
        "topicId": "M02-1",
        "question": "Why should tests evolve?",
        "answer": "Repeated unchanged tests may stop finding new issues; new risks and changes require updated coverage.",
        "difficulty": "Hard"
    },
    {
        "id": "Q045",
        "moduleId": "M02",
        "topicId": "M02-1",
        "question": "What is the absence-of-defects fallacy?",
        "answer": "A system can satisfy specifications and still fail to meet user needs.",
        "difficulty": "Hard"
    },
    {
        "id": "Q046",
        "moduleId": "M02",
        "topicId": "M02-2",
        "question": "What is component testing?",
        "answer": "Testing individual units or components in relative isolation.",
        "difficulty": "Easy"
    },
    {
        "id": "Q047",
        "moduleId": "M02",
        "topicId": "M02-2",
        "question": "What is system integration testing?",
        "answer": "Testing interactions between a system and other systems or external services.",
        "difficulty": "Medium"
    },
    {
        "id": "Q048",
        "moduleId": "M02",
        "topicId": "M02-2",
        "question": "What is acceptance testing?",
        "answer": "Evaluating whether a system satisfies business or user needs and acceptance criteria.",
        "difficulty": "Medium"
    },
    {
        "id": "Q049",
        "moduleId": "M02",
        "topicId": "M02-2",
        "question": "How do functional and non-functional testing differ?",
        "answer": "Functional testing checks what a system does; non-functional testing evaluates characteristics such as performance or usability.",
        "difficulty": "Hard"
    },
    {
        "id": "Q050",
        "moduleId": "M02",
        "topicId": "M02-2",
        "question": "How do confirmation and regression testing differ?",
        "answer": "Confirmation verifies a specific fix; regression checks whether changes adversely affected existing behavior.",
        "difficulty": "Hard"
    },
    {
        "id": "Q051",
        "moduleId": "M02",
        "topicId": "M02-3",
        "question": "What is black-box testing?",
        "answer": "Deriving tests from specified behavior without relying on internal implementation.",
        "difficulty": "Easy"
    },
    {
        "id": "Q052",
        "moduleId": "M02",
        "topicId": "M02-3",
        "question": "What is white-box testing?",
        "answer": "Deriving tests from internal structure, such as statements or branches.",
        "difficulty": "Medium"
    },
    {
        "id": "Q053",
        "moduleId": "M02",
        "topicId": "M02-3",
        "question": "When is a decision table useful?",
        "answer": "When combinations of conditions produce different business actions.",
        "difficulty": "Medium"
    },
    {
        "id": "Q054",
        "moduleId": "M02",
        "topicId": "M02-3",
        "question": "What is state transition testing?",
        "answer": "Testing valid and invalid transitions between states in response to events.",
        "difficulty": "Hard"
    },
    {
        "id": "Q055",
        "moduleId": "M02",
        "topicId": "M02-3",
        "question": "What is exploratory testing?",
        "answer": "Learning, designing and executing tests together, often guided by a timeboxed charter.",
        "difficulty": "Hard"
    },
    {
        "id": "Q056",
        "moduleId": "M02",
        "topicId": "M02-4",
        "question": "Why are boundary values important?",
        "answer": "Off-by-one errors and incorrect comparison operators often occur at range edges.",
        "difficulty": "Easy"
    },
    {
        "id": "Q057",
        "moduleId": "M02",
        "topicId": "M02-4",
        "question": "Which two-value boundary tests suit an inclusive integer range 1–100?",
        "answer": "Use 0, 1, 100 and 101 for the two transitions around the valid partition.",
        "difficulty": "Medium"
    },
    {
        "id": "Q058",
        "moduleId": "M02",
        "topicId": "M02-4",
        "question": "Which three-value tests suit that range?",
        "answer": "Use 0, 1, 2, 99, 100 and 101 to exercise boundaries and immediate neighbors.",
        "difficulty": "Medium"
    },
    {
        "id": "Q059",
        "moduleId": "M02",
        "topicId": "M02-4",
        "question": "Can BVA apply to unordered categories?",
        "answer": "No, meaningful boundary analysis requires ordered partitions.",
        "difficulty": "Hard"
    },
    {
        "id": "Q060",
        "moduleId": "M02",
        "topicId": "M02-4",
        "question": "How do you test a maximum length of 20 characters?",
        "answer": "Try lengths 19, 20 and 21; separately test the minimum and other rules.",
        "difficulty": "Hard"
    },
    {
        "id": "Q061",
        "moduleId": "M02",
        "topicId": "M02-5",
        "question": "What is an equivalence partition?",
        "answer": "A group of values expected to be processed in the same way.",
        "difficulty": "Easy"
    },
    {
        "id": "Q062",
        "moduleId": "M02",
        "topicId": "M02-5",
        "question": "Why choose one representative per partition?",
        "answer": "It reduces cases while covering distinct behavior, assuming the partition model is valid.",
        "difficulty": "Medium"
    },
    {
        "id": "Q063",
        "moduleId": "M02",
        "topicId": "M02-5",
        "question": "How is EP coverage calculated?",
        "answer": "Covered identified partitions divided by total identified partitions, multiplied by 100.",
        "difficulty": "Medium"
    },
    {
        "id": "Q064",
        "moduleId": "M02",
        "topicId": "M02-5",
        "question": "How do you test invalid partitions?",
        "answer": "Choose representative invalid values and verify the intended rejection or error behavior.",
        "difficulty": "Hard"
    },
    {
        "id": "Q065",
        "moduleId": "M02",
        "topicId": "M02-5",
        "question": "How do EP and BVA complement each other?",
        "answer": "EP covers behavior groups; BVA concentrates on edges of ordered groups.",
        "difficulty": "Hard"
    },
    {
        "id": "Q066",
        "moduleId": "M02",
        "topicId": "M02-6",
        "question": "What is severity versus priority?",
        "answer": "Severity describes impact; priority describes urgency or order of addressing a defect.",
        "difficulty": "Easy"
    },
    {
        "id": "Q067",
        "moduleId": "M02",
        "topicId": "M02-6",
        "question": "What makes a bug report reproducible?",
        "answer": "Clear preconditions, steps, data, environment and observed versus expected behavior.",
        "difficulty": "Medium"
    },
    {
        "id": "Q068",
        "moduleId": "M02",
        "topicId": "M02-6",
        "question": "What if a developer cannot reproduce a defect?",
        "answer": "Compare environments and data, provide evidence and reproduce together when possible.",
        "difficulty": "Medium"
    },
    {
        "id": "Q069",
        "moduleId": "M02",
        "topicId": "M02-6",
        "question": "What is defect triage?",
        "answer": "A collaborative assessment of defect validity, impact, urgency and ownership.",
        "difficulty": "Hard"
    },
    {
        "id": "Q070",
        "moduleId": "M02",
        "topicId": "M02-6",
        "question": "When can a defect be closed?",
        "answer": "After its agreed resolution is confirmed or an accepted disposition is documented.",
        "difficulty": "Hard"
    },
    {
        "id": "Q071",
        "moduleId": "M02",
        "topicId": "M02-7",
        "question": "What is product risk?",
        "answer": "A potential adverse consequence related to product quality, such as incorrect calculation.",
        "difficulty": "Easy"
    },
    {
        "id": "Q072",
        "moduleId": "M02",
        "topicId": "M02-7",
        "question": "What is project risk?",
        "answer": "A threat to project delivery, such as limited environments or staffing.",
        "difficulty": "Medium"
    },
    {
        "id": "Q073",
        "moduleId": "M02",
        "topicId": "M02-7",
        "question": "How do you assess risk?",
        "answer": "Estimate likelihood and impact with stakeholders and revisit estimates as evidence changes.",
        "difficulty": "Medium"
    },
    {
        "id": "Q074",
        "moduleId": "M02",
        "topicId": "M02-7",
        "question": "How does risk influence test coverage?",
        "answer": "Higher-risk areas generally receive earlier, deeper or more varied testing.",
        "difficulty": "Hard"
    },
    {
        "id": "Q075",
        "moduleId": "M02",
        "topicId": "M02-7",
        "question": "What is residual risk?",
        "answer": "Risk remaining after mitigation and testing, which should be communicated before release.",
        "difficulty": "Hard"
    },
    {
        "id": "Q076",
        "moduleId": "M03",
        "topicId": "M03-1",
        "question": "What is a data-driven test?",
        "answer": "A test whose behavior is reused across distinct data rows or parameter sets.",
        "difficulty": "Easy"
    },
    {
        "id": "Q077",
        "moduleId": "M03",
        "topicId": "M03-1",
        "question": "How does TestNG DataProvider help?",
        "answer": "It supplies argument sets to a test method, producing separate invocations.",
        "difficulty": "Medium"
    },
    {
        "id": "Q078",
        "moduleId": "M03",
        "topicId": "M03-1",
        "question": "What belongs in test data?",
        "answer": "Inputs, expected outcomes and relevant scenario labels rather than procedural code.",
        "difficulty": "Medium"
    },
    {
        "id": "Q079",
        "moduleId": "M03",
        "topicId": "M03-1",
        "question": "What is a common drawback?",
        "answer": "Large or poorly named datasets can obscure intent and make failures harder to diagnose.",
        "difficulty": "Hard"
    },
    {
        "id": "Q080",
        "moduleId": "M03",
        "topicId": "M03-1",
        "question": "How do you avoid shared test-data conflicts?",
        "answer": "Use unique records, isolated accounts or controlled setup and cleanup per case.",
        "difficulty": "Hard"
    },
    {
        "id": "Q081",
        "moduleId": "M03",
        "topicId": "M03-2",
        "question": "What is BDD?",
        "answer": "A collaborative approach to discovering and specifying behavior through examples.",
        "difficulty": "Easy"
    },
    {
        "id": "Q082",
        "moduleId": "M03",
        "topicId": "M03-2",
        "question": "What do Given, When and Then represent?",
        "answer": "Initial context, an action or event, and expected observable outcomes.",
        "difficulty": "Medium"
    },
    {
        "id": "Q083",
        "moduleId": "M03",
        "topicId": "M03-2",
        "question": "What is a step definition?",
        "answer": "Code linking a scenario step to executable test behavior.",
        "difficulty": "Medium"
    },
    {
        "id": "Q084",
        "moduleId": "M03",
        "topicId": "M03-2",
        "question": "Should every UI click become a Gherkin step?",
        "answer": "No. Describe meaningful behavior, keeping low-level mechanics in automation code.",
        "difficulty": "Hard"
    },
    {
        "id": "Q085",
        "moduleId": "M03",
        "topicId": "M03-2",
        "question": "How do you prevent duplicated step definitions?",
        "answer": "Use consistent domain terms and reusable abstractions without making steps excessively generic.",
        "difficulty": "Hard"
    },
    {
        "id": "Q086",
        "moduleId": "M03",
        "topicId": "M03-3",
        "question": "What makes a framework hybrid?",
        "answer": "It integrates more than one pattern or approach, such as data-driven tests and page objects.",
        "difficulty": "Easy"
    },
    {
        "id": "Q087",
        "moduleId": "M03",
        "topicId": "M03-3",
        "question": "When is a hybrid framework useful?",
        "answer": "When different test layers or scenario types benefit from shared but distinct abstractions.",
        "difficulty": "Medium"
    },
    {
        "id": "Q088",
        "moduleId": "M03",
        "topicId": "M03-3",
        "question": "What is the main risk of hybrid design?",
        "answer": "Unnecessary complexity and overlapping responsibilities can make maintenance harder.",
        "difficulty": "Medium"
    },
    {
        "id": "Q089",
        "moduleId": "M03",
        "topicId": "M03-3",
        "question": "How would you organize shared utilities?",
        "answer": "Group stable helpers by responsibility, with explicit dependencies and minimal hidden state.",
        "difficulty": "Hard"
    },
    {
        "id": "Q090",
        "moduleId": "M03",
        "topicId": "M03-3",
        "question": "How do you measure framework health?",
        "answer": "Track reliability, execution time, diagnostic quality, maintenance effort and coverage of important risks.",
        "difficulty": "Hard"
    },
    {
        "id": "Q091",
        "moduleId": "M03",
        "topicId": "M03-4",
        "question": "What problem does POM solve?",
        "answer": "It reduces duplicated UI interaction logic and localizes changes to selectors and page behavior.",
        "difficulty": "Easy"
    },
    {
        "id": "Q092",
        "moduleId": "M03",
        "topicId": "M03-4",
        "question": "Should a page object contain all assertions?",
        "answer": "Usually keep scenario-specific assertions in tests; reusable page invariants may be appropriate.",
        "difficulty": "Medium"
    },
    {
        "id": "Q093",
        "moduleId": "M03",
        "topicId": "M03-4",
        "question": "How do you model reusable components?",
        "answer": "Create component objects for elements such as navigation bars or dialogs and compose them into pages.",
        "difficulty": "Medium"
    },
    {
        "id": "Q094",
        "moduleId": "M03",
        "topicId": "M03-4",
        "question": "How does POM differ from Page Factory?",
        "answer": "POM is a design pattern; Selenium Page Factory is one optional mechanism for initializing page elements.",
        "difficulty": "Hard"
    },
    {
        "id": "Q095",
        "moduleId": "M03",
        "topicId": "M03-4",
        "question": "What indicates an oversized page object?",
        "answer": "Unrelated workflows, numerous conditionals and responsibilities spanning multiple independent pages.",
        "difficulty": "Hard"
    },
    {
        "id": "Q096",
        "moduleId": "M03",
        "topicId": "M03-5",
        "question": "What is a test fixture?",
        "answer": "Reusable setup and teardown for resources required by tests.",
        "difficulty": "Easy"
    },
    {
        "id": "Q097",
        "moduleId": "M03",
        "topicId": "M03-5",
        "question": "What is a test data factory?",
        "answer": "A helper that creates valid or customized test records with sensible defaults.",
        "difficulty": "Medium"
    },
    {
        "id": "Q098",
        "moduleId": "M03",
        "topicId": "M03-5",
        "question": "Why avoid production customer data?",
        "answer": "It can expose private information and create nondeterministic or unsafe test behavior.",
        "difficulty": "Medium"
    },
    {
        "id": "Q099",
        "moduleId": "M03",
        "topicId": "M03-5",
        "question": "What is the difference between test and worker scope?",
        "answer": "Test scope creates a resource per test; worker scope shares it within a worker process.",
        "difficulty": "Hard"
    },
    {
        "id": "Q100",
        "moduleId": "M03",
        "topicId": "M03-5",
        "question": "How should cleanup handle failures?",
        "answer": "Use teardown mechanisms that run after failures and safely remove only owned resources.",
        "difficulty": "Hard"
    },
    {
        "id": "Q101",
        "moduleId": "M03",
        "topicId": "M03-6",
        "question": "What is parallel test execution?",
        "answer": "Running multiple test cases simultaneously using separate threads, processes or environments.",
        "difficulty": "Easy"
    },
    {
        "id": "Q102",
        "moduleId": "M03",
        "topicId": "M03-6",
        "question": "Why do tests fail only in parallel?",
        "answer": "Shared accounts, files, global state or resource contention can create race conditions.",
        "difficulty": "Medium"
    },
    {
        "id": "Q103",
        "moduleId": "M03",
        "topicId": "M03-6",
        "question": "What is sharding?",
        "answer": "Splitting a test suite into subsets that run on separate machines or jobs.",
        "difficulty": "Medium"
    },
    {
        "id": "Q104",
        "moduleId": "M03",
        "topicId": "M03-6",
        "question": "How do you choose worker count?",
        "answer": "Measure resource consumption and stability, then balance concurrency with infrastructure limits.",
        "difficulty": "Hard"
    },
    {
        "id": "Q105",
        "moduleId": "M03",
        "topicId": "M03-6",
        "question": "How can you diagnose a parallel-only failure?",
        "answer": "Reproduce with controlled concurrency, inspect artifacts and isolate shared dependencies.",
        "difficulty": "Hard"
    },
    {
        "id": "Q106",
        "moduleId": "M04",
        "topicId": "M04-1",
        "question": "When should you use const instead of let?",
        "answer": "Use const when the binding will not be reassigned; object contents can still change.",
        "difficulty": "Easy"
    },
    {
        "id": "Q107",
        "moduleId": "M04",
        "topicId": "M04-1",
        "question": "What is a union type?",
        "answer": "A type that permits values from multiple specified types, such as string or number.",
        "difficulty": "Medium"
    },
    {
        "id": "Q108",
        "moduleId": "M04",
        "topicId": "M04-1",
        "question": "How do any and unknown differ?",
        "answer": "any disables most checking; unknown requires narrowing before use.",
        "difficulty": "Medium"
    },
    {
        "id": "Q109",
        "moduleId": "M04",
        "topicId": "M04-1",
        "question": "What is type inference?",
        "answer": "The compiler derives a type from expressions and contextual information.",
        "difficulty": "Hard"
    },
    {
        "id": "Q110",
        "moduleId": "M04",
        "topicId": "M04-1",
        "question": "What is the difference between null and undefined?",
        "answer": "null represents an explicit absent value; undefined often means unassigned or missing.",
        "difficulty": "Hard"
    },
    {
        "id": "Q111",
        "moduleId": "M04",
        "topicId": "M04-2",
        "question": "How do you type a function parameter?",
        "answer": "Declare its type after a colon, such as status: number.",
        "difficulty": "Easy"
    },
    {
        "id": "Q112",
        "moduleId": "M04",
        "topicId": "M04-2",
        "question": "How do optional and default parameters differ?",
        "answer": "An optional parameter may be undefined; a default supplies a value when omitted or undefined.",
        "difficulty": "Medium"
    },
    {
        "id": "Q113",
        "moduleId": "M04",
        "topicId": "M04-2",
        "question": "What is a rest parameter?",
        "answer": "It collects remaining arguments into an array, such as ...values: number[].",
        "difficulty": "Medium"
    },
    {
        "id": "Q114",
        "moduleId": "M04",
        "topicId": "M04-2",
        "question": "How do arrow functions differ from regular functions?",
        "answer": "Arrow functions capture lexical this and cannot be used as constructors.",
        "difficulty": "Hard"
    },
    {
        "id": "Q115",
        "moduleId": "M04",
        "topicId": "M04-2",
        "question": "What does void mean in a return type?",
        "answer": "The caller should not expect a meaningful returned value.",
        "difficulty": "Hard"
    },
    {
        "id": "Q116",
        "moduleId": "M04",
        "topicId": "M04-3",
        "question": "What is a callback?",
        "answer": "A function supplied as an argument for another function to call.",
        "difficulty": "Easy"
    },
    {
        "id": "Q117",
        "moduleId": "M04",
        "topicId": "M04-3",
        "question": "Are callbacks always asynchronous?",
        "answer": "No. Array map and filter call their callbacks synchronously.",
        "difficulty": "Medium"
    },
    {
        "id": "Q118",
        "moduleId": "M04",
        "topicId": "M04-3",
        "question": "How do you type a predicate callback?",
        "answer": "Use a function type such as (status: number) => boolean.",
        "difficulty": "Medium"
    },
    {
        "id": "Q119",
        "moduleId": "M04",
        "topicId": "M04-3",
        "question": "What is a higher-order function?",
        "answer": "A function that accepts functions as arguments or returns a function.",
        "difficulty": "Hard"
    },
    {
        "id": "Q120",
        "moduleId": "M04",
        "topicId": "M04-3",
        "question": "What happens if an async callback is passed to forEach?",
        "answer": "forEach does not await its promises; use for...of with await or Promise.all when appropriate.",
        "difficulty": "Hard"
    },
    {
        "id": "Q121",
        "moduleId": "M04",
        "topicId": "M04-4",
        "question": "What is a closure?",
        "answer": "A function together with access to its surrounding lexical bindings.",
        "difficulty": "Easy"
    },
    {
        "id": "Q122",
        "moduleId": "M04",
        "topicId": "M04-4",
        "question": "Why can a returned function remember local variables?",
        "answer": "Its closure keeps the required lexical environment accessible while the function remains reachable.",
        "difficulty": "Medium"
    },
    {
        "id": "Q123",
        "moduleId": "M04",
        "topicId": "M04-4",
        "question": "Do closures capture only initial values?",
        "answer": "No. They capture bindings, so updates to those bindings can be observed.",
        "difficulty": "Medium"
    },
    {
        "id": "Q124",
        "moduleId": "M04",
        "topicId": "M04-4",
        "question": "How can closures help automation?",
        "answer": "A factory can return a validator configured with an expected status or environment.",
        "difficulty": "Hard"
    },
    {
        "id": "Q125",
        "moduleId": "M04",
        "topicId": "M04-4",
        "question": "What is a common closure pitfall?",
        "answer": "Capturing mutable shared state unintentionally can make behavior depend on earlier operations.",
        "difficulty": "Hard"
    },
    {
        "id": "Q126",
        "moduleId": "M04",
        "topicId": "M04-5",
        "question": "What are the states of a promise?",
        "answer": "Pending, fulfilled and rejected.",
        "difficulty": "Easy"
    },
    {
        "id": "Q127",
        "moduleId": "M04",
        "topicId": "M04-5",
        "question": "What does then return?",
        "answer": "A new promise whose outcome depends on the callback and any returned value or promise.",
        "difficulty": "Medium"
    },
    {
        "id": "Q128",
        "moduleId": "M04",
        "topicId": "M04-5",
        "question": "How do Promise.all and allSettled differ?",
        "answer": "all rejects when an input rejects; allSettled waits for every outcome.",
        "difficulty": "Medium"
    },
    {
        "id": "Q129",
        "moduleId": "M04",
        "topicId": "M04-5",
        "question": "How do you handle a rejected promise?",
        "answer": "Use catch or try/catch around an awaited promise.",
        "difficulty": "Hard"
    },
    {
        "id": "Q130",
        "moduleId": "M04",
        "topicId": "M04-5",
        "question": "Does Promise.all start operations itself?",
        "answer": "No. It combines supplied values or promises; creating those promises may already have started work.",
        "difficulty": "Hard"
    },
    {
        "id": "Q131",
        "moduleId": "M04",
        "topicId": "M04-6",
        "question": "What does an async function return?",
        "answer": "It always returns a promise, wrapping ordinary return values and thrown errors.",
        "difficulty": "Easy"
    },
    {
        "id": "Q132",
        "moduleId": "M04",
        "topicId": "M04-6",
        "question": "Does await block the JavaScript thread?",
        "answer": "No. It suspends the current async function while other event-loop work can proceed.",
        "difficulty": "Medium"
    },
    {
        "id": "Q133",
        "moduleId": "M04",
        "topicId": "M04-6",
        "question": "How do you run independent async operations concurrently?",
        "answer": "Create their promises together and await Promise.all when fail-fast behavior is suitable.",
        "difficulty": "Medium"
    },
    {
        "id": "Q134",
        "moduleId": "M04",
        "topicId": "M04-6",
        "question": "What happens if you forget await in a test?",
        "answer": "The test may finish or continue before the operation completes, leading to incorrect results or unhandled errors.",
        "difficulty": "Hard"
    },
    {
        "id": "Q135",
        "moduleId": "M04",
        "topicId": "M04-6",
        "question": "How do you catch errors from await?",
        "answer": "Wrap the awaited expression in try/catch or let the rejection propagate to the caller.",
        "difficulty": "Hard"
    },
    {
        "id": "Q136",
        "moduleId": "M04",
        "topicId": "M04-7",
        "question": "What is encapsulation?",
        "answer": "Keeping implementation details behind a controlled public interface.",
        "difficulty": "Easy"
    },
    {
        "id": "Q137",
        "moduleId": "M04",
        "topicId": "M04-7",
        "question": "How does an interface differ from a class?",
        "answer": "An interface describes a type contract; a class defines runtime construction and behavior.",
        "difficulty": "Medium"
    },
    {
        "id": "Q138",
        "moduleId": "M04",
        "topicId": "M04-7",
        "question": "What is polymorphism?",
        "answer": "Using different implementations through a shared interface or base type.",
        "difficulty": "Medium"
    },
    {
        "id": "Q139",
        "moduleId": "M04",
        "topicId": "M04-7",
        "question": "Why prefer composition in many framework designs?",
        "answer": "It combines focused behaviors without forcing rigid inheritance hierarchies.",
        "difficulty": "Hard"
    },
    {
        "id": "Q140",
        "moduleId": "M04",
        "topicId": "M04-7",
        "question": "What is the difference between private and public members?",
        "answer": "Public members are accessible through the class interface; private members restrict access according to the language rules.",
        "difficulty": "Hard"
    },
    {
        "id": "Q141",
        "moduleId": "M04",
        "topicId": "M04-8",
        "question": "How do map and filter differ?",
        "answer": "map transforms each item; filter retains items meeting a predicate.",
        "difficulty": "Easy"
    },
    {
        "id": "Q142",
        "moduleId": "M04",
        "topicId": "M04-8",
        "question": "What does find return if nothing matches?",
        "answer": "undefined.",
        "difficulty": "Medium"
    },
    {
        "id": "Q143",
        "moduleId": "M04",
        "topicId": "M04-8",
        "question": "When is Set useful?",
        "answer": "When you need unique values or efficient membership checks.",
        "difficulty": "Medium"
    },
    {
        "id": "Q144",
        "moduleId": "M04",
        "topicId": "M04-8",
        "question": "How does Map differ from a plain object?",
        "answer": "Map accepts keys of arbitrary types and provides explicit collection methods.",
        "difficulty": "Hard"
    },
    {
        "id": "Q145",
        "moduleId": "M04",
        "topicId": "M04-8",
        "question": "What does reduce do?",
        "answer": "It accumulates array items into a result using a reducer and usually an initial value.",
        "difficulty": "Hard"
    },
    {
        "id": "Q146",
        "moduleId": "M05",
        "topicId": "M05-1",
        "question": "What are browser, context and page?",
        "answer": "A browser is the engine instance; a context is an isolated session; a page is a tab-like document container.",
        "difficulty": "Easy"
    },
    {
        "id": "Q147",
        "moduleId": "M05",
        "topicId": "M05-1",
        "question": "Which browser engines does Playwright support?",
        "answer": "Chromium, Firefox and WebKit; WebKit testing is not identical to testing installed Safari.",
        "difficulty": "Medium"
    },
    {
        "id": "Q148",
        "moduleId": "M05",
        "topicId": "M05-1",
        "question": "Why are browser contexts useful?",
        "answer": "They isolate cookies and storage while allowing efficient independent sessions within one browser.",
        "difficulty": "Medium"
    },
    {
        "id": "Q149",
        "moduleId": "M05",
        "topicId": "M05-1",
        "question": "How does Playwright differ from Selenium?",
        "answer": "Playwright provides integrated browser automation features and a runner; Selenium implements WebDriver-based browser automation with a broad ecosystem.",
        "difficulty": "Hard"
    },
    {
        "id": "Q150",
        "moduleId": "M05",
        "topicId": "M05-1",
        "question": "What is headless mode?",
        "answer": "Running a browser without displaying its normal graphical window.",
        "difficulty": "Hard"
    },
    {
        "id": "Q151",
        "moduleId": "M05",
        "topicId": "M05-2",
        "question": "Why prefer getByRole for a button?",
        "answer": "It targets user-facing semantics and accessible names rather than fragile implementation details.",
        "difficulty": "Easy"
    },
    {
        "id": "Q152",
        "moduleId": "M05",
        "topicId": "M05-2",
        "question": "When is getByTestId appropriate?",
        "answer": "When a stable explicit test contract is needed and user-facing locators are impractical.",
        "difficulty": "Medium"
    },
    {
        "id": "Q153",
        "moduleId": "M05",
        "topicId": "M05-2",
        "question": "What is locator strictness?",
        "answer": "Single-element operations fail when multiple elements match instead of silently choosing one.",
        "difficulty": "Medium"
    },
    {
        "id": "Q154",
        "moduleId": "M05",
        "topicId": "M05-2",
        "question": "How do you narrow a locator?",
        "answer": "Chain locators or filter by text or nested elements within an appropriate scope.",
        "difficulty": "Hard"
    },
    {
        "id": "Q155",
        "moduleId": "M05",
        "topicId": "M05-2",
        "question": "How do locators differ from element handles?",
        "answer": "Locators resolve elements when used; handles refer to particular DOM elements that may become stale.",
        "difficulty": "Hard"
    },
    {
        "id": "Q156",
        "moduleId": "M05",
        "topicId": "M05-3",
        "question": "What is a web-first assertion?",
        "answer": "An assertion on a locator that retries until the expected condition holds or times out.",
        "difficulty": "Easy"
    },
    {
        "id": "Q157",
        "moduleId": "M05",
        "topicId": "M05-3",
        "question": "How do you assert an element's text?",
        "answer": "Use await expect(locator).toHaveText(expected) for the intended exact or pattern match.",
        "difficulty": "Medium"
    },
    {
        "id": "Q158",
        "moduleId": "M05",
        "topicId": "M05-3",
        "question": "Why use toBeVisible instead of a raw isVisible check?",
        "answer": "toBeVisible retries, while isVisible returns the current visibility without that assertion retry loop.",
        "difficulty": "Medium"
    },
    {
        "id": "Q159",
        "moduleId": "M05",
        "topicId": "M05-3",
        "question": "What is a soft assertion?",
        "answer": "A recorded assertion failure that allows further test statements to execute while still failing the test.",
        "difficulty": "Hard"
    },
    {
        "id": "Q160",
        "moduleId": "M05",
        "topicId": "M05-3",
        "question": "What makes an assertion meaningful?",
        "answer": "It verifies an observable business outcome rather than only confirming that a click occurred.",
        "difficulty": "Hard"
    },
    {
        "id": "Q161",
        "moduleId": "M05",
        "topicId": "M05-4",
        "question": "What does Playwright check before a typical click?",
        "answer": "That one element resolves and is visible, stable, enabled and able to receive events.",
        "difficulty": "Easy"
    },
    {
        "id": "Q162",
        "moduleId": "M05",
        "topicId": "M05-4",
        "question": "Why avoid fixed sleeps?",
        "answer": "They waste time when the app is fast and fail when the app needs longer than expected.",
        "difficulty": "Medium"
    },
    {
        "id": "Q163",
        "moduleId": "M05",
        "topicId": "M05-4",
        "question": "Does auto-waiting guarantee business data is ready?",
        "answer": "No. Assert the business condition or wait for the specific relevant event.",
        "difficulty": "Medium"
    },
    {
        "id": "Q164",
        "moduleId": "M05",
        "topicId": "M05-4",
        "question": "When should force be avoided?",
        "answer": "When it bypasses a meaningful actionability condition and hides a real usability problem.",
        "difficulty": "Hard"
    },
    {
        "id": "Q165",
        "moduleId": "M05",
        "topicId": "M05-4",
        "question": "How do you wait for a dynamic status?",
        "answer": "Use a retrying locator assertion for the expected status text or state.",
        "difficulty": "Hard"
    },
    {
        "id": "Q166",
        "moduleId": "M05",
        "topicId": "M05-5",
        "question": "What does the built-in page fixture provide?",
        "answer": "A page associated with an isolated test context managed by the test runner.",
        "difficulty": "Easy"
    },
    {
        "id": "Q167",
        "moduleId": "M05",
        "topicId": "M05-5",
        "question": "How do you create a custom fixture?",
        "answer": "Use test.extend with typed fixture definitions and provide resources through use.",
        "difficulty": "Medium"
    },
    {
        "id": "Q168",
        "moduleId": "M05",
        "topicId": "M05-5",
        "question": "Where should fixture cleanup happen?",
        "answer": "After await use(resource), using appropriate cleanup safeguards such as finally where needed.",
        "difficulty": "Medium"
    },
    {
        "id": "Q169",
        "moduleId": "M05",
        "topicId": "M05-5",
        "question": "When choose a worker-scoped fixture?",
        "answer": "For expensive resources safely shared by tests in the same worker.",
        "difficulty": "Hard"
    },
    {
        "id": "Q170",
        "moduleId": "M05",
        "topicId": "M05-5",
        "question": "How do fixtures differ from beforeEach?",
        "answer": "Fixtures express reusable dependencies with scoped setup and teardown; hooks execute lifecycle callbacks.",
        "difficulty": "Hard"
    },
    {
        "id": "Q171",
        "moduleId": "M05",
        "topicId": "M05-6",
        "question": "What is baseURL used for?",
        "answer": "It resolves relative navigation and applicable request URLs against a configured base address.",
        "difficulty": "Easy"
    },
    {
        "id": "Q172",
        "moduleId": "M05",
        "topicId": "M05-6",
        "question": "What are projects in Playwright Test?",
        "answer": "Named configurations that can run tests with different browsers, devices or settings.",
        "difficulty": "Medium"
    },
    {
        "id": "Q173",
        "moduleId": "M05",
        "topicId": "M05-6",
        "question": "What is the difference between test timeout and assertion timeout?",
        "answer": "One limits test execution; the other limits a retrying assertion unless overridden.",
        "difficulty": "Medium"
    },
    {
        "id": "Q174",
        "moduleId": "M05",
        "topicId": "M05-6",
        "question": "What are retries for?",
        "answer": "Re-running a failed test to collect evidence or mitigate transient failures, not replacing root-cause fixes.",
        "difficulty": "Hard"
    },
    {
        "id": "Q175",
        "moduleId": "M05",
        "topicId": "M05-6",
        "question": "What does webServer configuration do?",
        "answer": "It manages starting or reusing a server for test execution and waiting for its configured readiness.",
        "difficulty": "Hard"
    },
    {
        "id": "Q176",
        "moduleId": "M05",
        "topicId": "M05-7",
        "question": "What is page.route used for?",
        "answer": "Registering a handler to intercept matching network requests and decide how to process them.",
        "difficulty": "Easy"
    },
    {
        "id": "Q177",
        "moduleId": "M05",
        "topicId": "M05-7",
        "question": "How do fulfill and continue differ?",
        "answer": "fulfill supplies a response; continue sends the request onward to the network.",
        "difficulty": "Medium"
    },
    {
        "id": "Q178",
        "moduleId": "M05",
        "topicId": "M05-7",
        "question": "How do you avoid missing a fast response?",
        "answer": "Create the waitForResponse promise before triggering the action, then await it.",
        "difficulty": "Medium"
    },
    {
        "id": "Q179",
        "moduleId": "M05",
        "topicId": "M05-7",
        "question": "What is a tradeoff of mocked responses?",
        "answer": "They increase determinism but do not verify that the actual service and UI integrate correctly.",
        "difficulty": "Hard"
    },
    {
        "id": "Q180",
        "moduleId": "M05",
        "topicId": "M05-7",
        "question": "When should you use a real backend in E2E tests?",
        "answer": "For important integration journeys where real contracts, persistence or service behavior must be validated.",
        "difficulty": "Hard"
    },
    {
        "id": "Q181",
        "moduleId": "M05",
        "topicId": "M05-8",
        "question": "What is the HTML reporter?",
        "answer": "A navigable report showing test results, failures and available attachments.",
        "difficulty": "Easy"
    },
    {
        "id": "Q182",
        "moduleId": "M05",
        "topicId": "M05-8",
        "question": "What does a Playwright trace provide?",
        "answer": "Recorded actions and supporting context such as snapshots and network details, depending on settings.",
        "difficulty": "Medium"
    },
    {
        "id": "Q183",
        "moduleId": "M05",
        "topicId": "M05-8",
        "question": "When should traces be collected?",
        "answer": "On failures or retries to balance diagnostic value with runtime and storage overhead.",
        "difficulty": "Medium"
    },
    {
        "id": "Q184",
        "moduleId": "M05",
        "topicId": "M05-8",
        "question": "What is a flaky test?",
        "answer": "A test that sometimes passes and sometimes fails without a relevant intentional change.",
        "difficulty": "Hard"
    },
    {
        "id": "Q185",
        "moduleId": "M05",
        "topicId": "M05-8",
        "question": "How should CI preserve test evidence?",
        "answer": "Upload reports and relevant artifacts even when tests fail, while avoiding sensitive data exposure.",
        "difficulty": "Hard"
    },
    {
        "id": "Q186",
        "moduleId": "M06",
        "topicId": "M06-1",
        "question": "How do == and equals differ for Java objects?",
        "answer": "== compares references; equals may compare logical equality when implemented appropriately.",
        "difficulty": "Easy"
    },
    {
        "id": "Q187",
        "moduleId": "M06",
        "topicId": "M06-1",
        "question": "What is the difference between checked and unchecked exceptions?",
        "answer": "Checked exceptions generally require handling or declaration; unchecked exceptions do not have that compile-time requirement.",
        "difficulty": "Medium"
    },
    {
        "id": "Q188",
        "moduleId": "M06",
        "topicId": "M06-1",
        "question": "Why use generics?",
        "answer": "They provide compile-time type safety for reusable classes and methods.",
        "difficulty": "Medium"
    },
    {
        "id": "Q189",
        "moduleId": "M06",
        "topicId": "M06-1",
        "question": "How do ArrayList and HashSet differ?",
        "answer": "ArrayList preserves list order and duplicates; HashSet stores unique elements without guaranteed iteration order.",
        "difficulty": "Hard"
    },
    {
        "id": "Q190",
        "moduleId": "M06",
        "topicId": "M06-1",
        "question": "What does final mean on a variable?",
        "answer": "It cannot be reassigned after initialization; a referenced object's contents may remain mutable.",
        "difficulty": "Hard"
    },
    {
        "id": "Q191",
        "moduleId": "M06",
        "topicId": "M06-2",
        "question": "What is Selenium WebDriver?",
        "answer": "A browser automation API and implementation ecosystem based on the WebDriver standard.",
        "difficulty": "Easy"
    },
    {
        "id": "Q192",
        "moduleId": "M06",
        "topicId": "M06-2",
        "question": "What is the difference between close and quit?",
        "answer": "close closes the current window; quit ends the session and closes associated windows.",
        "difficulty": "Medium"
    },
    {
        "id": "Q193",
        "moduleId": "M06",
        "topicId": "M06-2",
        "question": "What causes a stale element reference?",
        "answer": "A stored element reference no longer points to an element in the current DOM or context.",
        "difficulty": "Medium"
    },
    {
        "id": "Q194",
        "moduleId": "M06",
        "topicId": "M06-2",
        "question": "How should you choose Selenium locators?",
        "answer": "Prefer stable IDs or meaningful attributes and scoped CSS selectors over fragile absolute paths.",
        "difficulty": "Hard"
    },
    {
        "id": "Q195",
        "moduleId": "M06",
        "topicId": "M06-2",
        "question": "How do you switch to a new window?",
        "answer": "Get the relevant window handle and use driver.switchTo().window(handle).",
        "difficulty": "Hard"
    },
    {
        "id": "Q196",
        "moduleId": "M06",
        "topicId": "M06-3",
        "question": "What is an explicit wait?",
        "answer": "Polling for a specified condition until it succeeds or a timeout occurs.",
        "difficulty": "Easy"
    },
    {
        "id": "Q197",
        "moduleId": "M06",
        "topicId": "M06-3",
        "question": "What is an implicit wait?",
        "answer": "A session setting that affects how long element searches retry before failing.",
        "difficulty": "Medium"
    },
    {
        "id": "Q198",
        "moduleId": "M06",
        "topicId": "M06-3",
        "question": "Why avoid mixing implicit and explicit waits?",
        "answer": "Their interaction can make actual waiting times difficult to predict.",
        "difficulty": "Medium"
    },
    {
        "id": "Q199",
        "moduleId": "M06",
        "topicId": "M06-3",
        "question": "When is a fluent wait useful?",
        "answer": "When you need customized polling intervals, timeouts or ignored exceptions.",
        "difficulty": "Hard"
    },
    {
        "id": "Q200",
        "moduleId": "M06",
        "topicId": "M06-3",
        "question": "How do you wait for a dynamic element safely?",
        "answer": "Use an explicit condition for the required visibility, state or business outcome.",
        "difficulty": "Hard"
    },
    {
        "id": "Q201",
        "moduleId": "M06",
        "topicId": "M06-4",
        "question": "What does @BeforeMethod do?",
        "answer": "Runs before each applicable test method invocation.",
        "difficulty": "Easy"
    },
    {
        "id": "Q202",
        "moduleId": "M06",
        "topicId": "M06-4",
        "question": "What is @DataProvider used for?",
        "answer": "Providing parameter sets to test methods for separate invocations.",
        "difficulty": "Medium"
    },
    {
        "id": "Q203",
        "moduleId": "M06",
        "topicId": "M06-4",
        "question": "Why use TestNG groups?",
        "answer": "To organize tests and selectively run suites such as smoke or regression.",
        "difficulty": "Medium"
    },
    {
        "id": "Q204",
        "moduleId": "M06",
        "topicId": "M06-4",
        "question": "What is a TestNG listener?",
        "answer": "A callback mechanism that observes lifecycle events and supports reporting or other integrations.",
        "difficulty": "Hard"
    },
    {
        "id": "Q205",
        "moduleId": "M06",
        "topicId": "M06-4",
        "question": "How can parallel TestNG tests remain reliable?",
        "answer": "Keep driver instances and test data isolated and avoid mutable shared state.",
        "difficulty": "Hard"
    },
    {
        "id": "Q206",
        "moduleId": "M06",
        "topicId": "M06-5",
        "question": "What is Gherkin?",
        "answer": "A structured language for expressing behavior examples in features and scenarios.",
        "difficulty": "Easy"
    },
    {
        "id": "Q207",
        "moduleId": "M06",
        "topicId": "M06-5",
        "question": "What is a Scenario Outline?",
        "answer": "A scenario template executed with rows from an Examples table.",
        "difficulty": "Medium"
    },
    {
        "id": "Q208",
        "moduleId": "M06",
        "topicId": "M06-5",
        "question": "What are Cucumber hooks?",
        "answer": "Lifecycle callbacks used for supporting setup or teardown around scenarios or steps.",
        "difficulty": "Medium"
    },
    {
        "id": "Q209",
        "moduleId": "M06",
        "topicId": "M06-5",
        "question": "What are tags useful for?",
        "answer": "Selecting subsets of scenarios and applying conditional hooks or execution settings.",
        "difficulty": "Hard"
    },
    {
        "id": "Q210",
        "moduleId": "M06",
        "topicId": "M06-5",
        "question": "How do you prevent step-definition ambiguity?",
        "answer": "Use distinct step expressions and consistent domain vocabulary to avoid overlapping matches.",
        "difficulty": "Hard"
    },
    {
        "id": "Q211",
        "moduleId": "M06",
        "topicId": "M06-6",
        "question": "What is Selenium Grid?",
        "answer": "Infrastructure for routing WebDriver sessions to suitable remote browser execution resources.",
        "difficulty": "Easy"
    },
    {
        "id": "Q212",
        "moduleId": "M06",
        "topicId": "M06-6",
        "question": "What is RemoteWebDriver used for?",
        "answer": "Creating and controlling a WebDriver session on a remote endpoint.",
        "difficulty": "Medium"
    },
    {
        "id": "Q213",
        "moduleId": "M06",
        "topicId": "M06-6",
        "question": "How does Grid select a node?",
        "answer": "It matches requested capabilities against available compatible slots and session capacity.",
        "difficulty": "Medium"
    },
    {
        "id": "Q214",
        "moduleId": "M06",
        "topicId": "M06-6",
        "question": "Does Grid make an individual test faster?",
        "answer": "Not necessarily; it mainly reduces suite duration through concurrent and distributed execution.",
        "difficulty": "Hard"
    },
    {
        "id": "Q215",
        "moduleId": "M06",
        "topicId": "M06-6",
        "question": "How do you troubleshoot a queued session?",
        "answer": "Check requested capabilities, node availability, slot limits and Grid logs.",
        "difficulty": "Hard"
    },
    {
        "id": "Q216",
        "moduleId": "M07",
        "topicId": "M07-1",
        "question": "Does REST require JSON?",
        "answer": "No. REST can use different representations, although JSON is common in HTTP APIs.",
        "difficulty": "Easy"
    },
    {
        "id": "Q217",
        "moduleId": "M07",
        "topicId": "M07-1",
        "question": "What is statelessness in REST?",
        "answer": "Each request carries the context needed to process it without relying on server-side client session state.",
        "difficulty": "Medium"
    },
    {
        "id": "Q218",
        "moduleId": "M07",
        "topicId": "M07-1",
        "question": "What is SOAP?",
        "answer": "A protocol for exchanging structured XML messages using an envelope and defined processing rules.",
        "difficulty": "Medium"
    },
    {
        "id": "Q219",
        "moduleId": "M07",
        "topicId": "M07-1",
        "question": "What is WSDL?",
        "answer": "A machine-readable description of a web service contract, including operations and messages.",
        "difficulty": "Hard"
    },
    {
        "id": "Q220",
        "moduleId": "M07",
        "topicId": "M07-1",
        "question": "How do you test an API contract?",
        "answer": "Verify inputs, outputs, types, status or faults and compatibility with the documented contract.",
        "difficulty": "Hard"
    },
    {
        "id": "Q221",
        "moduleId": "M07",
        "topicId": "M07-2",
        "question": "What is the difference between PUT and PATCH?",
        "answer": "PUT requests creation or replacement of the target representation; PATCH applies a partial modification described by a patch document.",
        "difficulty": "Easy"
    },
    {
        "id": "Q222",
        "moduleId": "M07",
        "topicId": "M07-2",
        "question": "What is a safe HTTP method?",
        "answer": "A method with semantics intended to be read-only, such as GET or HEAD.",
        "difficulty": "Medium"
    },
    {
        "id": "Q223",
        "moduleId": "M07",
        "topicId": "M07-2",
        "question": "What is idempotency?",
        "answer": "Repeating an identical request has the same intended effect as making it once.",
        "difficulty": "Medium"
    },
    {
        "id": "Q224",
        "moduleId": "M07",
        "topicId": "M07-2",
        "question": "Is DELETE idempotent?",
        "answer": "Its semantics are idempotent; repeated calls may return different status codes.",
        "difficulty": "Hard"
    },
    {
        "id": "Q225",
        "moduleId": "M07",
        "topicId": "M07-2",
        "question": "Is POST always non-idempotent in practice?",
        "answer": "Its method semantics do not guarantee idempotency; an application can implement it using an appropriate contract.",
        "difficulty": "Hard"
    },
    {
        "id": "Q226",
        "moduleId": "M07",
        "topicId": "M07-3",
        "question": "How do 200 and 201 differ?",
        "answer": "200 indicates success; 201 indicates one or more resources were created.",
        "difficulty": "Easy"
    },
    {
        "id": "Q227",
        "moduleId": "M07",
        "topicId": "M07-3",
        "question": "What does 202 Accepted mean?",
        "answer": "The request was accepted for processing, but processing is not necessarily complete.",
        "difficulty": "Medium"
    },
    {
        "id": "Q228",
        "moduleId": "M07",
        "topicId": "M07-3",
        "question": "How do 401 and 403 differ?",
        "answer": "401 indicates missing or invalid authentication credentials; 403 indicates the server refuses the request.",
        "difficulty": "Medium"
    },
    {
        "id": "Q229",
        "moduleId": "M07",
        "topicId": "M07-3",
        "question": "What does 409 Conflict represent?",
        "answer": "The request conflicts with the current state of the target resource.",
        "difficulty": "Hard"
    },
    {
        "id": "Q230",
        "moduleId": "M07",
        "topicId": "M07-3",
        "question": "How do 500 and 503 differ?",
        "answer": "500 is a general unexpected server error; 503 indicates temporary unavailability.",
        "difficulty": "Hard"
    },
    {
        "id": "Q231",
        "moduleId": "M07",
        "topicId": "M07-4",
        "question": "How do authentication and authorization differ?",
        "answer": "Authentication determines who the caller is; authorization determines what the caller may do.",
        "difficulty": "Easy"
    },
    {
        "id": "Q232",
        "moduleId": "M07",
        "topicId": "M07-4",
        "question": "What is a bearer token?",
        "answer": "A credential that grants access to the party presenting it, subject to the service's checks.",
        "difficulty": "Medium"
    },
    {
        "id": "Q233",
        "moduleId": "M07",
        "topicId": "M07-4",
        "question": "What should API authentication tests cover?",
        "answer": "Valid, missing, expired and invalid test credentials plus permitted and denied operations.",
        "difficulty": "Medium"
    },
    {
        "id": "Q234",
        "moduleId": "M07",
        "topicId": "M07-4",
        "question": "Why should credentials not appear in logs?",
        "answer": "Logs and artifacts may be accessible to others; credentials must remain protected.",
        "difficulty": "Hard"
    },
    {
        "id": "Q235",
        "moduleId": "M07",
        "topicId": "M07-4",
        "question": "What is token expiry?",
        "answer": "A validity deadline after which a token should no longer authorize requests under its contract.",
        "difficulty": "Hard"
    },
    {
        "id": "Q236",
        "moduleId": "M07",
        "topicId": "M07-5",
        "question": "What is a Postman collection?",
        "answer": "An organized group of requests and associated scripts or configuration.",
        "difficulty": "Easy"
    },
    {
        "id": "Q237",
        "moduleId": "M07",
        "topicId": "M07-5",
        "question": "What is an environment variable?",
        "answer": "A named value used to configure requests for a particular environment.",
        "difficulty": "Medium"
    },
    {
        "id": "Q238",
        "moduleId": "M07",
        "topicId": "M07-5",
        "question": "What can a post-response script verify?",
        "answer": "Status codes, response fields, schemas and other expected outcomes.",
        "difficulty": "Medium"
    },
    {
        "id": "Q239",
        "moduleId": "M07",
        "topicId": "M07-5",
        "question": "Why parameterize the base URL?",
        "answer": "The same collection can run against approved development and test environments without rewriting endpoints.",
        "difficulty": "Hard"
    },
    {
        "id": "Q240",
        "moduleId": "M07",
        "topicId": "M07-5",
        "question": "How do you manage sensitive variables?",
        "answer": "Keep credentials out of shared collections and use approved secret storage with appropriate access controls.",
        "difficulty": "Hard"
    },
    {
        "id": "Q241",
        "moduleId": "M07",
        "topicId": "M07-6",
        "question": "What is REST Assured used for?",
        "answer": "Automating HTTP API requests and response assertions in Java tests.",
        "difficulty": "Easy"
    },
    {
        "id": "Q242",
        "moduleId": "M07",
        "topicId": "M07-6",
        "question": "What are the roles of given, when and then in REST Assured?",
        "answer": "Request setup, request execution and response validation.",
        "difficulty": "Medium"
    },
    {
        "id": "Q243",
        "moduleId": "M07",
        "topicId": "M07-6",
        "question": "Why use a RequestSpecification?",
        "answer": "It centralizes reusable request settings such as base URI and content type.",
        "difficulty": "Medium"
    },
    {
        "id": "Q244",
        "moduleId": "M07",
        "topicId": "M07-6",
        "question": "What is JSON path useful for?",
        "answer": "Selecting particular values from structured JSON responses for assertions.",
        "difficulty": "Hard"
    },
    {
        "id": "Q245",
        "moduleId": "M07",
        "topicId": "M07-6",
        "question": "How do you test a creation endpoint?",
        "answer": "Send a controlled payload, verify the documented response and confirm the created resource where appropriate.",
        "difficulty": "Hard"
    },
    {
        "id": "Q246",
        "moduleId": "M08",
        "topicId": "M08-1",
        "question": "Which SQL statements implement CRUD?",
        "answer": "INSERT, SELECT, UPDATE and DELETE.",
        "difficulty": "Easy"
    },
    {
        "id": "Q247",
        "moduleId": "M08",
        "topicId": "M08-1",
        "question": "Why is WHERE important for UPDATE and DELETE?",
        "answer": "It limits affected rows to the intended records rather than changing all rows.",
        "difficulty": "Medium"
    },
    {
        "id": "Q248",
        "moduleId": "M08",
        "topicId": "M08-1",
        "question": "What is a primary key?",
        "answer": "A unique, non-null identifier for a row or combination of columns.",
        "difficulty": "Medium"
    },
    {
        "id": "Q249",
        "moduleId": "M08",
        "topicId": "M08-1",
        "question": "How do you verify an update?",
        "answer": "Read the intended row afterward and compare changed and unaffected fields with expectations.",
        "difficulty": "Hard"
    },
    {
        "id": "Q250",
        "moduleId": "M08",
        "topicId": "M08-1",
        "question": "Why use transactions in test setup?",
        "answer": "They can group related changes atomically and enable rollback when appropriate.",
        "difficulty": "Hard"
    },
    {
        "id": "Q251",
        "moduleId": "M08",
        "topicId": "M08-2",
        "question": "How do INNER and LEFT JOIN differ?",
        "answer": "INNER returns matching rows; LEFT also retains unmatched left rows with null right-side values.",
        "difficulty": "Easy"
    },
    {
        "id": "Q252",
        "moduleId": "M08",
        "topicId": "M08-2",
        "question": "What causes duplicated rows after a join?",
        "answer": "One-to-many or many-to-many matches can produce multiple output rows per source row.",
        "difficulty": "Medium"
    },
    {
        "id": "Q253",
        "moduleId": "M08",
        "topicId": "M08-2",
        "question": "What is a self join?",
        "answer": "Joining a table to itself with aliases to compare related rows.",
        "difficulty": "Medium"
    },
    {
        "id": "Q254",
        "moduleId": "M08",
        "topicId": "M08-2",
        "question": "How can a WHERE predicate affect a LEFT JOIN?",
        "answer": "A predicate rejecting null right-side values can remove unmatched rows, effectively narrowing the result.",
        "difficulty": "Hard"
    },
    {
        "id": "Q255",
        "moduleId": "M08",
        "topicId": "M08-2",
        "question": "What is a CROSS JOIN?",
        "answer": "It produces every combination of rows from the input tables.",
        "difficulty": "Hard"
    },
    {
        "id": "Q256",
        "moduleId": "M08",
        "topicId": "M08-3",
        "question": "What is a scalar subquery?",
        "answer": "A subquery expected to produce one column and at most one row, yielding null if no row exists in common SQL systems.",
        "difficulty": "Easy"
    },
    {
        "id": "Q257",
        "moduleId": "M08",
        "topicId": "M08-3",
        "question": "What does EXISTS check?",
        "answer": "Whether a subquery returns at least one row.",
        "difficulty": "Medium"
    },
    {
        "id": "Q258",
        "moduleId": "M08",
        "topicId": "M08-3",
        "question": "What is a correlated subquery?",
        "answer": "A nested query that references columns from an outer query.",
        "difficulty": "Medium"
    },
    {
        "id": "Q259",
        "moduleId": "M08",
        "topicId": "M08-3",
        "question": "Why can NOT IN with NULL be surprising?",
        "answer": "SQL three-valued logic can make comparisons unknown and exclude rows unexpectedly.",
        "difficulty": "Hard"
    },
    {
        "id": "Q260",
        "moduleId": "M08",
        "topicId": "M08-3",
        "question": "When might a join be preferable?",
        "answer": "When it expresses the relationship more clearly or produces needed columns; compare plans for performance.",
        "difficulty": "Hard"
    },
    {
        "id": "Q261",
        "moduleId": "M08",
        "topicId": "M08-4",
        "question": "What is a CTE?",
        "answer": "A named query expression introduced by WITH and scoped to the containing statement.",
        "difficulty": "Easy"
    },
    {
        "id": "Q262",
        "moduleId": "M08",
        "topicId": "M08-4",
        "question": "Why use a CTE?",
        "answer": "To separate complex logic into readable steps and reuse named query expressions within a statement.",
        "difficulty": "Medium"
    },
    {
        "id": "Q263",
        "moduleId": "M08",
        "topicId": "M08-4",
        "question": "Is a CTE permanently stored?",
        "answer": "No. A normal CTE is scoped to its statement; it is not a persistent table.",
        "difficulty": "Medium"
    },
    {
        "id": "Q264",
        "moduleId": "M08",
        "topicId": "M08-4",
        "question": "What is a recursive CTE?",
        "answer": "A CTE that references its own result to process hierarchical or iterative data.",
        "difficulty": "Hard"
    },
    {
        "id": "Q265",
        "moduleId": "M08",
        "topicId": "M08-4",
        "question": "Does a CTE always improve performance?",
        "answer": "No. Behavior depends on database optimization and query structure; inspect execution plans.",
        "difficulty": "Hard"
    },
    {
        "id": "Q266",
        "moduleId": "M08",
        "topicId": "M08-5",
        "question": "How do COUNT(*) and COUNT(column) differ?",
        "answer": "COUNT(*) counts rows; COUNT(column) counts rows with non-null values in that column.",
        "difficulty": "Easy"
    },
    {
        "id": "Q267",
        "moduleId": "M08",
        "topicId": "M08-5",
        "question": "What does GROUP BY do?",
        "answer": "It forms groups of rows for aggregation by specified expressions.",
        "difficulty": "Medium"
    },
    {
        "id": "Q268",
        "moduleId": "M08",
        "topicId": "M08-5",
        "question": "How do WHERE and HAVING differ?",
        "answer": "WHERE filters input rows; HAVING filters groups after grouping.",
        "difficulty": "Medium"
    },
    {
        "id": "Q269",
        "moduleId": "M08",
        "topicId": "M08-5",
        "question": "How does AVG treat NULL?",
        "answer": "It ignores null inputs; when no non-null values exist, the result is generally null.",
        "difficulty": "Hard"
    },
    {
        "id": "Q270",
        "moduleId": "M08",
        "topicId": "M08-5",
        "question": "How do you count distinct values?",
        "answer": "Use COUNT(DISTINCT column) to count distinct non-null values.",
        "difficulty": "Hard"
    },
    {
        "id": "Q271",
        "moduleId": "M08",
        "topicId": "M08-6",
        "question": "What is referential integrity?",
        "answer": "A relationship constraint ensuring a foreign-key value refers to a permitted referenced key, subject to null rules.",
        "difficulty": "Easy"
    },
    {
        "id": "Q272",
        "moduleId": "M08",
        "topicId": "M08-6",
        "question": "What does ACID stand for?",
        "answer": "Atomicity, consistency, isolation and durability.",
        "difficulty": "Medium"
    },
    {
        "id": "Q273",
        "moduleId": "M08",
        "topicId": "M08-6",
        "question": "What is a rollback?",
        "answer": "Reversing uncommitted changes in a transaction.",
        "difficulty": "Medium"
    },
    {
        "id": "Q274",
        "moduleId": "M08",
        "topicId": "M08-6",
        "question": "Should every UI test query the database?",
        "answer": "No. Use direct database checks when persistence or integrity is a specific risk; avoid unnecessary implementation coupling.",
        "difficulty": "Hard"
    },
    {
        "id": "Q275",
        "moduleId": "M08",
        "topicId": "M08-6",
        "question": "How do you keep test records isolated?",
        "answer": "Use dedicated test environments, unique identifiers and controlled cleanup.",
        "difficulty": "Hard"
    },
    {
        "id": "Q276",
        "moduleId": "M09",
        "topicId": "M09-1",
        "question": "What does git add do?",
        "answer": "It stages selected content for the next commit.",
        "difficulty": "Easy"
    },
    {
        "id": "Q277",
        "moduleId": "M09",
        "topicId": "M09-1",
        "question": "How do commit and push differ?",
        "answer": "Commit records a local snapshot; push transfers selected commits and references to a remote.",
        "difficulty": "Medium"
    },
    {
        "id": "Q278",
        "moduleId": "M09",
        "topicId": "M09-1",
        "question": "What is a branch?",
        "answer": "A movable reference to a commit that supports an independent line of work.",
        "difficulty": "Medium"
    },
    {
        "id": "Q279",
        "moduleId": "M09",
        "topicId": "M09-1",
        "question": "What is a merge conflict?",
        "answer": "An overlapping or incompatible change that Git cannot resolve automatically.",
        "difficulty": "Hard"
    },
    {
        "id": "Q280",
        "moduleId": "M09",
        "topicId": "M09-1",
        "question": "What is git revert used for?",
        "answer": "Creating a new commit that reverses the effect of an earlier commit without rewriting shared history.",
        "difficulty": "Hard"
    },
    {
        "id": "Q281",
        "moduleId": "M09",
        "topicId": "M09-2",
        "question": "What is a workflow?",
        "answer": "A configured automation containing jobs and triggers, commonly defined in YAML.",
        "difficulty": "Easy"
    },
    {
        "id": "Q282",
        "moduleId": "M09",
        "topicId": "M09-2",
        "question": "How do jobs and steps differ?",
        "answer": "Jobs execute on runners; steps are ordered operations within a job.",
        "difficulty": "Medium"
    },
    {
        "id": "Q283",
        "moduleId": "M09",
        "topicId": "M09-2",
        "question": "What is a matrix strategy?",
        "answer": "A way to generate job variants across combinations such as browsers or runtimes.",
        "difficulty": "Medium"
    },
    {
        "id": "Q284",
        "moduleId": "M09",
        "topicId": "M09-2",
        "question": "What is an artifact?",
        "answer": "A file or collection preserved from a workflow run, such as a test report.",
        "difficulty": "Hard"
    },
    {
        "id": "Q285",
        "moduleId": "M09",
        "topicId": "M09-2",
        "question": "How should workflow secrets be handled?",
        "answer": "Use approved secret storage and limited permissions; never print or commit credentials.",
        "difficulty": "Hard"
    },
    {
        "id": "Q286",
        "moduleId": "M09",
        "topicId": "M09-3",
        "question": "What is a Jenkins pipeline?",
        "answer": "A defined sequence of automated delivery tasks, often stored in a Jenkinsfile.",
        "difficulty": "Easy"
    },
    {
        "id": "Q287",
        "moduleId": "M09",
        "topicId": "M09-3",
        "question": "What is an agent?",
        "answer": "An execution resource that runs allocated pipeline work.",
        "difficulty": "Medium"
    },
    {
        "id": "Q288",
        "moduleId": "M09",
        "topicId": "M09-3",
        "question": "What is a stage?",
        "answer": "A logical grouping of pipeline activities such as build, test or deploy.",
        "difficulty": "Medium"
    },
    {
        "id": "Q289",
        "moduleId": "M09",
        "topicId": "M09-3",
        "question": "How do you run independent test groups concurrently?",
        "answer": "Use a parallel pipeline structure with sufficient isolated execution resources.",
        "difficulty": "Hard"
    },
    {
        "id": "Q290",
        "moduleId": "M09",
        "topicId": "M09-3",
        "question": "How do you diagnose failed CI tests?",
        "answer": "Inspect logs and artifacts, compare environment configuration and reproduce the failure where possible.",
        "difficulty": "Hard"
    },
    {
        "id": "Q291",
        "moduleId": "M09",
        "topicId": "M09-4",
        "question": "How do images and containers differ?",
        "answer": "An image is a packaged template; a container is a running or stopped instance based on an image.",
        "difficulty": "Easy"
    },
    {
        "id": "Q292",
        "moduleId": "M09",
        "topicId": "M09-4",
        "question": "What is a Dockerfile?",
        "answer": "A set of instructions for building an image.",
        "difficulty": "Medium"
    },
    {
        "id": "Q293",
        "moduleId": "M09",
        "topicId": "M09-4",
        "question": "Why use volumes?",
        "answer": "They can retain or share data outside a container's writable layer.",
        "difficulty": "Medium"
    },
    {
        "id": "Q294",
        "moduleId": "M09",
        "topicId": "M09-4",
        "question": "How do containers differ from virtual machines?",
        "answer": "Containers share the host or VM kernel rather than each running a separate guest kernel.",
        "difficulty": "Hard"
    },
    {
        "id": "Q295",
        "moduleId": "M09",
        "topicId": "M09-4",
        "question": "How can Docker improve test reproducibility?",
        "answer": "Pin compatible dependencies and configuration so test environments are more consistent across machines.",
        "difficulty": "Hard"
    },
    {
        "id": "Q296",
        "moduleId": "M09",
        "topicId": "M09-5",
        "question": "What is a Pod?",
        "answer": "The smallest deployable Kubernetes unit, containing one or more cooperating containers.",
        "difficulty": "Easy"
    },
    {
        "id": "Q297",
        "moduleId": "M09",
        "topicId": "M09-5",
        "question": "What is a Deployment?",
        "answer": "A controller-managed resource for declaring and updating replicated workloads.",
        "difficulty": "Medium"
    },
    {
        "id": "Q298",
        "moduleId": "M09",
        "topicId": "M09-5",
        "question": "What is a Service?",
        "answer": "An abstraction providing a stable network access point to a set of endpoints.",
        "difficulty": "Medium"
    },
    {
        "id": "Q299",
        "moduleId": "M09",
        "topicId": "M09-5",
        "question": "How do readiness and liveness probes differ?",
        "answer": "Readiness controls whether a workload should receive traffic; liveness can trigger restart of an unhealthy container.",
        "difficulty": "Hard"
    },
    {
        "id": "Q300",
        "moduleId": "M09",
        "topicId": "M09-5",
        "question": "What is the difference between Docker and Kubernetes?",
        "answer": "Docker commonly builds and runs containers; Kubernetes orchestrates containerized workloads across infrastructure.",
        "difficulty": "Hard"
    },
    {
        "id": "Q301",
        "moduleId": "M10",
        "topicId": "M10-1",
        "question": "How should you structure Tell me about yourself?",
        "answer": "Start with your current professional focus, mention relevant experience and finish with why the role fits.",
        "difficulty": "Easy"
    },
    {
        "id": "Q302",
        "moduleId": "M10",
        "topicId": "M10-1",
        "question": "How do you describe your strongest technical skills?",
        "answer": "Name skills you can demonstrate, connect them to a real project and describe your contribution.",
        "difficulty": "Medium"
    },
    {
        "id": "Q303",
        "moduleId": "M10",
        "topicId": "M10-1",
        "question": "How do you explain a career transition?",
        "answer": "State the actual motivation positively and explain relevant transferable skills and recent learning.",
        "difficulty": "Medium"
    },
    {
        "id": "Q304",
        "moduleId": "M10",
        "topicId": "M10-1",
        "question": "How do you keep an introduction concise?",
        "answer": "Focus on two or three role-relevant points and avoid unrelated personal history.",
        "difficulty": "Hard"
    },
    {
        "id": "Q305",
        "moduleId": "M10",
        "topicId": "M10-1",
        "question": "Why should we hire you?",
        "answer": "Connect proven skills and specific examples to the team's needs without exaggerating results.",
        "difficulty": "Hard"
    },
    {
        "id": "Q306",
        "moduleId": "M10",
        "topicId": "M10-1",
        "question": "How do you answer What are you learning now?",
        "answer": "Identify a real learning goal, describe your practice project and explain how it complements your existing skills.",
        "difficulty": "Medium"
    },
    {
        "id": "Q307",
        "moduleId": "M10",
        "topicId": "M10-2",
        "question": "What is STAR?",
        "answer": "A structure for telling a concrete example through Situation, Task, Action and Result.",
        "difficulty": "Easy"
    },
    {
        "id": "Q308",
        "moduleId": "M10",
        "topicId": "M10-2",
        "question": "What belongs in the Situation?",
        "answer": "Only enough background to explain the problem and relevant constraints.",
        "difficulty": "Medium"
    },
    {
        "id": "Q309",
        "moduleId": "M10",
        "topicId": "M10-2",
        "question": "How do you distinguish Task and Action?",
        "answer": "Task is your responsibility; Action describes the specific steps you took.",
        "difficulty": "Medium"
    },
    {
        "id": "Q310",
        "moduleId": "M10",
        "topicId": "M10-2",
        "question": "What if you do not know the exact numeric result?",
        "answer": "Describe the observed qualitative outcome and avoid inventing metrics.",
        "difficulty": "Hard"
    },
    {
        "id": "Q311",
        "moduleId": "M10",
        "topicId": "M10-2",
        "question": "How do you demonstrate ownership in a team example?",
        "answer": "Explain your personal contribution while acknowledging collaborators accurately.",
        "difficulty": "Hard"
    },
    {
        "id": "Q312",
        "moduleId": "M10",
        "topicId": "M10-2",
        "question": "How can you finish a STAR answer with reflection?",
        "answer": "State what you learned and what you would repeat or improve next time.",
        "difficulty": "Medium"
    },
    {
        "id": "Q313",
        "moduleId": "M10",
        "topicId": "M10-3",
        "question": "Tell me about a difficult technical problem.",
        "answer": "Choose a real example, explain the investigation and tradeoffs, and report the verified outcome.",
        "difficulty": "Easy"
    },
    {
        "id": "Q314",
        "moduleId": "M10",
        "topicId": "M10-3",
        "question": "How do you handle a flaky automation test?",
        "answer": "Reproduce under controlled conditions, inspect synchronization and data dependencies, then validate the fix repeatedly.",
        "difficulty": "Medium"
    },
    {
        "id": "Q315",
        "moduleId": "M10",
        "topicId": "M10-3",
        "question": "Tell me about a mistake you made.",
        "answer": "Describe a genuine mistake, how you corrected it and what changed in your process.",
        "difficulty": "Medium"
    },
    {
        "id": "Q316",
        "moduleId": "M10",
        "topicId": "M10-3",
        "question": "How do you handle a tight deadline?",
        "answer": "Agree on priorities, reduce lower-value scope transparently and communicate remaining risk.",
        "difficulty": "Hard"
    },
    {
        "id": "Q317",
        "moduleId": "M10",
        "topicId": "M10-3",
        "question": "How do you learn an unfamiliar tool?",
        "answer": "Identify a concrete use case, study documentation, build a small example and seek feedback.",
        "difficulty": "Hard"
    },
    {
        "id": "Q318",
        "moduleId": "M10",
        "topicId": "M10-3",
        "question": "Tell me about a time a solution did not work.",
        "answer": "Explain the original reasoning, evidence that it failed, the revised approach and lessons learned.",
        "difficulty": "Medium"
    },
    {
        "id": "Q319",
        "moduleId": "M10",
        "topicId": "M10-4",
        "question": "What if a developer says your defect is not a bug?",
        "answer": "Review the acceptance criteria together, share evidence and clarify expected behavior with the relevant stakeholders.",
        "difficulty": "Easy"
    },
    {
        "id": "Q320",
        "moduleId": "M10",
        "topicId": "M10-4",
        "question": "How do you handle disagreement over test scope?",
        "answer": "Discuss quality risks, available time and alternatives, then document the agreed coverage.",
        "difficulty": "Medium"
    },
    {
        "id": "Q321",
        "moduleId": "M10",
        "topicId": "M10-4",
        "question": "How do you respond to critical feedback?",
        "answer": "Listen, clarify specifics and turn useful feedback into concrete improvements.",
        "difficulty": "Medium"
    },
    {
        "id": "Q322",
        "moduleId": "M10",
        "topicId": "M10-4",
        "question": "What if requirements conflict between stakeholders?",
        "answer": "Document the conflict and request an agreed decision from the accountable product representative.",
        "difficulty": "Hard"
    },
    {
        "id": "Q323",
        "moduleId": "M10",
        "topicId": "M10-4",
        "question": "How do you escalate a serious unresolved issue?",
        "answer": "Present facts, impact, attempted solutions and a clear decision needed through the appropriate channel.",
        "difficulty": "Hard"
    },
    {
        "id": "Q324",
        "moduleId": "M10",
        "topicId": "M10-4",
        "question": "How do you communicate a disagreement without damaging teamwork?",
        "answer": "Focus on the issue rather than the person, acknowledge other perspectives and look for a shared outcome.",
        "difficulty": "Medium"
    },
    {
        "id": "Q325",
        "moduleId": "M10",
        "topicId": "M10-5",
        "question": "Describe your automation framework.",
        "answer": "Explain the actual stack, test organization, reusable components, data setup and execution approach; distinguish your contribution.",
        "difficulty": "Easy"
    },
    {
        "id": "Q326",
        "moduleId": "M10",
        "topicId": "M10-5",
        "question": "How did you use APIs in UI automation?",
        "answer": "Describe a real authorized test setup or validation task using APIs to reduce repetitive UI steps.",
        "difficulty": "Medium"
    },
    {
        "id": "Q327",
        "moduleId": "M10",
        "topicId": "M10-5",
        "question": "How did you use SQL in testing?",
        "answer": "Explain how you prepared or verified test data in a controlled environment with a specific example.",
        "difficulty": "Medium"
    },
    {
        "id": "Q328",
        "moduleId": "M10",
        "topicId": "M10-5",
        "question": "How did you support cross-browser execution?",
        "answer": "Describe actual browser coverage, configuration and how you investigated differences.",
        "difficulty": "Hard"
    },
    {
        "id": "Q329",
        "moduleId": "M10",
        "topicId": "M10-5",
        "question": "What improvement would you make to your previous framework?",
        "answer": "Choose a real limitation and propose a specific improvement with measurable success criteria.",
        "difficulty": "Hard"
    },
    {
        "id": "Q330",
        "moduleId": "M10",
        "topicId": "M10-5",
        "question": "How would you explain your current Interview Hub project?",
        "answer": "Describe its React and TypeScript architecture, requirements, local storage and verified features; distinguish planned work from completed work.",
        "difficulty": "Medium"
    }
];
