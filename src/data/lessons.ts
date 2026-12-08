import type { LessonContent } from "../types";

// Interview Hub curriculum v1.1; preserve existing IDs when extending.
export const lessons: LessonContent[] = [
    {
        "topicId": "M01-1",
        "concept": "Software development life cycle organizes work from discovery to operation.",
        "keyPoints": [
            "Planning",
            "Requirements",
            "Design",
            "Implementation",
            "Verification",
            "Deployment",
            "Maintenance"
        ],
        "explanation": "Software development life cycle organizes work from discovery to operation.\n\nWhat is shift-left testing?\nStart quality activities early, such as reviewing requirements before implementation.\n\nWhat is the role of QA after deployment?\nMonitor quality signals, investigate reported defects and feed lessons into future testing.\n\nWhy review acceptance criteria before coding?\nIt exposes ambiguous expectations and reduces expensive rework.",
        "example": "A dashboard feature begins with user needs and ends with monitoring after release.",
        "interviewAnswer": "SDLC stands for Software Development Life Cycle. It is a structured process that guides software development from planning through deployment and maintenance.",
        "projectExperience": "Use a real release from TD Active Trader. Describe your automation contribution and the stage at which you validated the feature. Confirm any requirement or deployment responsibilities before claiming them.",
        "turkishExplanation": "Yazılımın fikirden bakıma uzanan yaşam döngüsüdür.",
        "practiceQuestions": [
            "What is SDLC?",
            "What are the phases of SDLC?",
            "What is the role of QA in SDLC?",
            "How do you approach unclear requirements?",
            "What is shift-left testing?",
            "What is the role of QA after deployment?",
            "Why review acceptance criteria before coding?",
            "What is the difference between verification and validation?"
        ]
    },
    {
        "topicId": "M01-2",
        "concept": "Testing activities organize how teams plan, analyze, design, implement, execute and complete testing.",
        "keyPoints": [
            "Planning",
            "Monitoring and control",
            "Analysis",
            "Design",
            "Implementation",
            "Execution",
            "Completion"
        ],
        "explanation": "Testing activities organize how teams plan, analyze, design, implement, execute and complete testing.\n\nWhat is test design?\nTranslate test conditions into test cases and coverage items, including expected outcomes.\n\nWhat is test implementation?\nPrepare executable procedures, data, suites and the required environment.\n\nWhat is test completion?\nSummarize outcomes, archive useful testware and communicate remaining risks.",
        "example": "For a login feature, identify test conditions, create data, execute tests and report residual risk.",
        "interviewAnswer": "STLC stands for Software Testing Life Cycle. It describes the activities involved in planning, designing, executing and completing software testing.",
        "projectExperience": "Connect Selenium Java test execution with the API and SQL data preparation you used. Explain the activities you personally performed.",
        "turkishExplanation": "Test yaşam döngüsü planlama, analiz, tasarım, uygulama, yürütme ve tamamlamayı kapsar.",
        "practiceQuestions": [
            "What is STLC?",
            "What is the difference between SDLC and STLC?",
            "What happens during test planning?",
            "What is test analysis?",
            "What is test design?",
            "What is test implementation?",
            "What is test completion?",
            "How do monitoring and control differ?"
        ]
    },
    {
        "topicId": "M01-3",
        "concept": "Agile favors iterative learning, incremental delivery and adapting to feedback.",
        "keyPoints": [
            "Small increments",
            "Stakeholder collaboration",
            "Feedback",
            "Working software",
            "Adaptation"
        ],
        "explanation": "Agile favors iterative learning, incremental delivery and adapting to feedback.\n\nHow do you handle changing requirements in Agile?\nDiscuss priority and impact with the team, update the backlog and adapt tests.\n\nWhat makes continuous feedback useful?\nIt reveals mismatched expectations early and helps prioritize improvements.\n\nIs Agile the same as Scrum?\nNo. Agile is a broader set of values and principles; Scrum is one framework.",
        "example": "Release search first, collect feedback and refine filters in a later increment.",
        "interviewAnswer": "Agile is an iterative and incremental approach to software development that emphasizes collaboration, frequent delivery, continuous feedback and adaptability.",
        "projectExperience": "If your team worked iteratively, describe one real increment and how your automation provided feedback. Do not assume Scrum ceremonies you cannot verify.",
        "turkishExplanation": "Agile, küçük teslimatlar ve geri bildirimle değişime uyum sağlamaktır.",
        "practiceQuestions": [
            "What is Agile?",
            "What is the difference between Agile and Waterfall?",
            "How does QA contribute to Agile development?",
            "What is an increment?",
            "How do you handle changing requirements in Agile?",
            "What makes continuous feedback useful?",
            "Is Agile the same as Scrum?",
            "What does incremental delivery mean?"
        ]
    },
    {
        "topicId": "M01-4",
        "concept": "Scrum uses timeboxed Sprints and shared goals to develop complex products empirically.",
        "keyPoints": [
            "Product Owner",
            "Scrum Master",
            "Developers",
            "Sprint Goal",
            "Product Backlog",
            "Increment"
        ],
        "explanation": "Scrum uses timeboxed Sprints and shared goals to develop complex products empirically.\n\nWhat are the Scrum artifacts and commitments?\nProduct Backlog with Product Goal, Sprint Backlog with Sprint Goal, and Increment with Definition of Done.\n\nWhat does the Product Owner do?\nMaximizes product value and is accountable for effective Product Backlog management.\n\nWhat does the Scrum Master do?\nHelps establish Scrum and improves Scrum Team effectiveness through coaching and facilitation.",
        "example": "A team plans a search improvement, inspects the outcome with stakeholders and improves its workflow.",
        "interviewAnswer": "The three Scrum accountabilities are Product Owner, Scrum Master and Developers. Together they form the Scrum Team.",
        "projectExperience": "Describe an actual Sprint activity you participated in, if applicable. Otherwise use Interview Hub sprint planning as your learning example.",
        "turkishExplanation": "Scrum, Sprint ve geri bildirimle karmaşık ürün geliştirmeyi düzenleyen bir çerçevedir.",
        "practiceQuestions": [
            "What are the three Scrum accountabilities?",
            "What happens during Sprint Planning?",
            "What is the difference between Sprint Review and Sprint Retrospective?",
            "What is the purpose of the Daily Scrum?",
            "What are the Scrum artifacts and commitments?",
            "What does the Product Owner do?",
            "What does the Scrum Master do?",
            "Who owns quality in Scrum?"
        ]
    },
    {
        "topicId": "M01-5",
        "concept": "Quality work combines prevention, product evaluation and communication of risks.",
        "keyPoints": [
            "Requirement review",
            "Risk assessment",
            "Test design",
            "Automation",
            "Defect reporting",
            "Release feedback"
        ],
        "explanation": "Quality work combines prevention, product evaluation and communication of risks.\n\nHow do you prioritize testing under time pressure?\nCover critical user journeys and highest risks first, then communicate untested scope.\n\nWhat is the difference between QA and testing?\nQA focuses on improving processes and preventing quality problems; testing evaluates work products and reveals defects.\n\nHow do you communicate release risk?\nSummarize coverage, failures, open defects and limitations so stakeholders can make informed decisions.",
        "example": "Review a search story for empty results, case sensitivity and combined filters before coding.",
        "interviewAnswer": "My responsibilities include reviewing requirements, identifying quality risks, designing and executing tests, maintaining automation frameworks, reporting defects and supporting releases.",
        "projectExperience": "Discuss your Selenium Java automation, API and SQL test setup, and parallel execution work. Add a concrete quality issue you personally handled.",
        "turkishExplanation": "QA, hata önleme, risk belirleme, test ve kalite geri bildirimini kapsar.",
        "practiceQuestions": [
            "What are your responsibilities as a QA engineer?",
            "How do you decide which test cases to automate?",
            "What would you do if you discovered a critical defect before a production release?",
            "How do you report a useful defect?",
            "How do you prioritize testing under time pressure?",
            "What is the difference between QA and testing?",
            "How do you communicate release risk?",
            "What is a test oracle?"
        ]
    },
    {
        "topicId": "M02-1",
        "concept": "Testing provides evidence about quality but cannot prove the absence of every defect.",
        "keyPoints": [
            "Exhaustive testing is impractical",
            "Early testing",
            "Defect clustering",
            "Tests need maintenance",
            "Context matters"
        ],
        "explanation": "Testing provides evidence about quality but cannot prove the absence of every defect.\n\nWhy is exhaustive testing impractical?\nMost nontrivial systems have too many input combinations, states and paths to test completely.\n\nWhat is defect clustering?\nA relatively small portion of components often contains a disproportionate number of defects.\n\nWhy should tests evolve?\nRepeated unchanged tests may stop finding new issues; new risks and changes require updated coverage.",
        "example": "A small set of high-risk login and permissions tests reveals more value than checking every possible string.",
        "interviewAnswer": "Testing provides evidence about quality but cannot prove the absence of every defect. No. Passing tests only provide evidence for the conditions and coverage tested.",
        "projectExperience": "Use a real test scenario from a project or Interview Hub and explain how you would apply this technique. Practice example to adapt: A small set of high-risk login and permissions tests reveals more value than checking every possible string.",
        "turkishExplanation": "Test, hataların varlığını gösterebilir; tüm hataların yokluğunu garanti etmez.",
        "practiceQuestions": [
            "Can testing prove software is defect-free?",
            "Why is exhaustive testing impractical?",
            "What is defect clustering?",
            "Why should tests evolve?",
            "What is the absence-of-defects fallacy?"
        ]
    },
    {
        "topicId": "M02-2",
        "concept": "Test levels distinguish scope; test types distinguish the quality characteristic or purpose being evaluated.",
        "keyPoints": [
            "Component",
            "Component integration",
            "System",
            "System integration",
            "Acceptance",
            "Functional and non-functional"
        ],
        "explanation": "Test levels distinguish scope; test types distinguish the quality characteristic or purpose being evaluated.\n\nWhat is system integration testing?\nTesting interactions between a system and other systems or external services.\n\nWhat is acceptance testing?\nEvaluating whether a system satisfies business or user needs and acceptance criteria.\n\nHow do functional and non-functional testing differ?\nFunctional testing checks what a system does; non-functional testing evaluates characteristics such as performance or usability.",
        "example": "Check a price calculation alone, its API integration, then the full user journey.",
        "interviewAnswer": "Test levels distinguish scope; test types distinguish the quality characteristic or purpose being evaluated. Testing individual units or components in relative isolation.",
        "projectExperience": "Use a real test scenario from a project or Interview Hub and explain how you would apply this technique. Practice example to adapt: Check a price calculation alone, its API integration, then the full user journey.",
        "turkishExplanation": "Test seviyeleri kapsamı, test türleri ise neyin değerlendirildiğini ifade eder.",
        "practiceQuestions": [
            "What is component testing?",
            "What is system integration testing?",
            "What is acceptance testing?",
            "How do functional and non-functional testing differ?",
            "How do confirmation and regression testing differ?"
        ]
    },
    {
        "topicId": "M02-3",
        "concept": "Test techniques help derive effective cases systematically from requirements, code or experience.",
        "keyPoints": [
            "Black-box",
            "White-box",
            "Experience-based",
            "Decision tables",
            "State transitions"
        ],
        "explanation": "Test techniques help derive effective cases systematically from requirements, code or experience.\n\nWhat is white-box testing?\nDeriving tests from internal structure, such as statements or branches.\n\nWhen is a decision table useful?\nWhen combinations of conditions produce different business actions.\n\nWhat is state transition testing?\nTesting valid and invalid transitions between states in response to events.",
        "example": "Test discount rules using a decision table and login lockout using state transitions.",
        "interviewAnswer": "Test techniques help derive effective cases systematically from requirements, code or experience. Deriving tests from specified behavior without relying on internal implementation.",
        "projectExperience": "Use a real test scenario from a project or Interview Hub and explain how you would apply this technique. Practice example to adapt: Test discount rules using a decision table and login lockout using state transitions.",
        "turkishExplanation": "Test tasarım teknikleri, sistematik ve etkili test senaryoları oluşturmayı sağlar.",
        "practiceQuestions": [
            "What is black-box testing?",
            "What is white-box testing?",
            "When is a decision table useful?",
            "What is state transition testing?",
            "What is exploratory testing?"
        ]
    },
    {
        "topicId": "M02-4",
        "concept": "Boundary value analysis targets values around the edges of ordered equivalence partitions.",
        "keyPoints": [
            "Ordered input",
            "Lower boundary",
            "Upper boundary",
            "Adjacent values",
            "Expected results"
        ],
        "explanation": "Boundary value analysis targets values around the edges of ordered equivalence partitions.\n\nWhich two-value boundary tests suit an inclusive integer range 1–100?\nUse 0, 1, 100 and 101 for the two transitions around the valid partition.\n\nWhich three-value tests suit that range?\nUse 0, 1, 2, 99, 100 and 101 to exercise boundaries and immediate neighbors.\n\nCan BVA apply to unordered categories?\nNo, meaningful boundary analysis requires ordered partitions.",
        "example": "An inclusive quantity range of 1 to 100 suggests values 0, 1, 2, 99, 100 and 101 for three-value coverage.",
        "interviewAnswer": "Boundary value analysis targets values around the edges of ordered equivalence partitions. Off-by-one errors and incorrect comparison operators often occur at range edges.",
        "projectExperience": "Use a real test scenario from a project or Interview Hub and explain how you would apply this technique. Practice example to adapt: An inclusive quantity range of 1 to 100 suggests values 0, 1, 2, 99, 100 and 101 for three-value coverage.",
        "turkishExplanation": "Sınır değer analizi, geçerli aralığın kenarındaki ve hemen yanındaki değerleri test eder.",
        "practiceQuestions": [
            "Why are boundary values important?",
            "Which two-value boundary tests suit an inclusive integer range 1–100?",
            "Which three-value tests suit that range?",
            "Can BVA apply to unordered categories?",
            "How do you test a maximum length of 20 characters?"
        ]
    },
    {
        "topicId": "M02-5",
        "concept": "Partitioning divides inputs or outputs into groups expected to behave similarly.",
        "keyPoints": [
            "Valid partition",
            "Invalid partition",
            "Representative",
            "Coverage",
            "Independent conditions"
        ],
        "explanation": "Partitioning divides inputs or outputs into groups expected to behave similarly.\n\nWhy choose one representative per partition?\nIt reduces cases while covering distinct behavior, assuming the partition model is valid.\n\nHow is EP coverage calculated?\nCovered identified partitions divided by total identified partitions, multiplied by 100.\n\nHow do you test invalid partitions?\nChoose representative invalid values and verify the intended rejection or error behavior.",
        "example": "For age eligibility of 18–65 in a fictional form, choose a value below, inside and above the range.",
        "interviewAnswer": "Partitioning divides inputs or outputs into groups expected to behave similarly. A group of values expected to be processed in the same way.",
        "projectExperience": "Use a real test scenario from a project or Interview Hub and explain how you would apply this technique. Practice example to adapt: For age eligibility of 18–65 in a fictional form, choose a value below, inside and above the range.",
        "turkishExplanation": "Eşdeğer bölümleme, aynı davranışı göstermesi beklenen değerleri gruplara ayırır.",
        "practiceQuestions": [
            "What is an equivalence partition?",
            "Why choose one representative per partition?",
            "How is EP coverage calculated?",
            "How do you test invalid partitions?",
            "How do EP and BVA complement each other?"
        ]
    },
    {
        "topicId": "M02-6",
        "concept": "Defect management tracks observed problems from discovery through assessment, resolution and closure.",
        "keyPoints": [
            "Reproduction",
            "Severity",
            "Priority",
            "Triage",
            "Retest",
            "Closure"
        ],
        "explanation": "Defect management tracks observed problems from discovery through assessment, resolution and closure.\n\nWhat makes a bug report reproducible?\nClear preconditions, steps, data, environment and observed versus expected behavior.\n\nWhat if a developer cannot reproduce a defect?\nCompare environments and data, provide evidence and reproduce together when possible.\n\nWhat is defect triage?\nA collaborative assessment of defect validity, impact, urgency and ownership.",
        "example": "Report a failed search with input, browser version, screenshot and expected results.",
        "interviewAnswer": "Defect management tracks observed problems from discovery through assessment, resolution and closure. Severity describes impact; priority describes urgency or order of addressing a defect.",
        "projectExperience": "Use a real test scenario from a project or Interview Hub and explain how you would apply this technique. Practice example to adapt: Report a failed search with input, browser version, screenshot and expected results.",
        "turkishExplanation": "Hata yönetimi, bulunan kusurların kaydı, önceliklendirilmesi ve çözümünü takip eder.",
        "practiceQuestions": [
            "What is severity versus priority?",
            "What makes a bug report reproducible?",
            "What if a developer cannot reproduce a defect?",
            "What is defect triage?",
            "When can a defect be closed?"
        ]
    },
    {
        "topicId": "M02-7",
        "concept": "Risk-based testing allocates testing effort according to the likelihood and impact of quality risks.",
        "keyPoints": [
            "Product risk",
            "Project risk",
            "Likelihood",
            "Impact",
            "Prioritization",
            "Residual risk"
        ],
        "explanation": "Risk-based testing allocates testing effort according to the likelihood and impact of quality risks.\n\nWhat is project risk?\nA threat to project delivery, such as limited environments or staffing.\n\nHow do you assess risk?\nEstimate likelihood and impact with stakeholders and revisit estimates as evidence changes.\n\nHow does risk influence test coverage?\nHigher-risk areas generally receive earlier, deeper or more varied testing.",
        "example": "Prioritize account access and data integrity ahead of minor display issues.",
        "interviewAnswer": "Risk-based testing allocates testing effort according to the likelihood and impact of quality risks. A potential adverse consequence related to product quality, such as incorrect calculation.",
        "projectExperience": "Use a real test scenario from a project or Interview Hub and explain how you would apply this technique. Practice example to adapt: Prioritize account access and data integrity ahead of minor display issues.",
        "turkishExplanation": "Risk tabanlı test, olasılık ve etkiye göre en önemli alanlara öncelik verir.",
        "practiceQuestions": [
            "What is product risk?",
            "What is project risk?",
            "How do you assess risk?",
            "How does risk influence test coverage?",
            "What is residual risk?"
        ]
    },
    {
        "topicId": "M03-1",
        "concept": "Data-driven tests run reusable test logic against multiple input and expected-output sets.",
        "keyPoints": [
            "Parameterization",
            "Data separation",
            "Expected values",
            "Readable case names",
            "Isolation"
        ],
        "explanation": "Data-driven tests run reusable test logic against multiple input and expected-output sets.\n\nHow does TestNG DataProvider help?\nIt supplies argument sets to a test method, producing separate invocations.\n\nWhat belongs in test data?\nInputs, expected outcomes and relevant scenario labels rather than procedural code.\n\nWhat is a common drawback?\nLarge or poorly named datasets can obscure intent and make failures harder to diagnose.",
        "example": "Run the same login validation against blank, invalid and valid test credentials.",
        "interviewAnswer": "Data-driven tests run reusable test logic against multiple input and expected-output sets. A test whose behavior is reused across distinct data rows or parameter sets.",
        "projectExperience": "If you used TestNG DataProvider in your project, explain a real dataset and expected outcomes. Otherwise demonstrate it in your own practice framework.",
        "turkishExplanation": "Veri odaklı framework, aynı test mantığını farklı veri setleriyle çalıştırır.",
        "practiceQuestions": [
            "What is a data-driven test?",
            "How does TestNG DataProvider help?",
            "What belongs in test data?",
            "What is a common drawback?",
            "How do you avoid shared test-data conflicts?"
        ]
    },
    {
        "topicId": "M03-2",
        "concept": "BDD helps teams discuss expected behavior using concrete examples and shared domain language.",
        "keyPoints": [
            "Collaboration",
            "Given/When/Then",
            "Scenarios",
            "Step definitions",
            "Domain language"
        ],
        "explanation": "BDD helps teams discuss expected behavior using concrete examples and shared domain language.\n\nWhat do Given, When and Then represent?\nInitial context, an action or event, and expected observable outcomes.\n\nWhat is a step definition?\nCode linking a scenario step to executable test behavior.\n\nShould every UI click become a Gherkin step?\nNo. Describe meaningful behavior, keeping low-level mechanics in automation code.",
        "example": "Describe question-answer visibility with a scenario before implementing it.",
        "interviewAnswer": "BDD helps teams discuss expected behavior using concrete examples and shared domain language. A collaborative approach to discovering and specifying behavior through examples.",
        "projectExperience": "Connect this pattern to a framework you actually built or a clearly labeled practice implementation. Practice example to adapt: Describe question-answer visibility with a scenario before implementing it.",
        "turkishExplanation": "BDD, beklenen davranışı anlaşılır örnekler ve ortak dil ile tanımlar.",
        "practiceQuestions": [
            "What is BDD?",
            "What do Given, When and Then represent?",
            "What is a step definition?",
            "Should every UI click become a Gherkin step?",
            "How do you prevent duplicated step definitions?"
        ]
    },
    {
        "topicId": "M03-3",
        "concept": "A hybrid framework combines complementary automation approaches according to project needs.",
        "keyPoints": [
            "Data-driven execution",
            "Page objects",
            "Reusable helpers",
            "Configuration",
            "Reporting"
        ],
        "explanation": "A hybrid framework combines complementary automation approaches according to project needs.\n\nWhen is a hybrid framework useful?\nWhen different test layers or scenario types benefit from shared but distinct abstractions.\n\nWhat is the main risk of hybrid design?\nUnnecessary complexity and overlapping responsibilities can make maintenance harder.\n\nHow would you organize shared utilities?\nGroup stable helpers by responsibility, with explicit dependencies and minimal hidden state.",
        "example": "Combine page objects for UI interactions with parameterized validation and API setup.",
        "interviewAnswer": "A hybrid framework combines complementary automation approaches according to project needs. It integrates more than one pattern or approach, such as data-driven tests and page objects.",
        "projectExperience": "Connect this pattern to a framework you actually built or a clearly labeled practice implementation. Practice example to adapt: Combine page objects for UI interactions with parameterized validation and API setup.",
        "turkishExplanation": "Hibrit framework, farklı otomasyon yaklaşımlarını ihtiyaca göre birleştirir.",
        "practiceQuestions": [
            "What makes a framework hybrid?",
            "When is a hybrid framework useful?",
            "What is the main risk of hybrid design?",
            "How would you organize shared utilities?",
            "How do you measure framework health?"
        ]
    },
    {
        "topicId": "M03-4",
        "concept": "Page objects encapsulate page-specific locators and interactions behind meaningful methods.",
        "keyPoints": [
            "Encapsulation",
            "Reusable actions",
            "Stable locators",
            "Single responsibility",
            "Composition"
        ],
        "explanation": "Page objects encapsulate page-specific locators and interactions behind meaningful methods.\n\nShould a page object contain all assertions?\nUsually keep scenario-specific assertions in tests; reusable page invariants may be appropriate.\n\nHow do you model reusable components?\nCreate component objects for elements such as navigation bars or dialogs and compose them into pages.\n\nHow does POM differ from Page Factory?\nPOM is a design pattern; Selenium Page Factory is one optional mechanism for initializing page elements.",
        "example": "A LoginPage exposes signIn instead of every test duplicating selectors and clicks.",
        "interviewAnswer": "Page objects encapsulate page-specific locators and interactions behind meaningful methods. It reduces duplicated UI interaction logic and localizes changes to selectors and page behavior.",
        "projectExperience": "Use a real Selenium page object if you used this pattern. Explain which locators or interactions it encapsulated and how that reduced duplication.",
        "turkishExplanation": "Page Object Model, sayfa locator ve işlemlerini tekrar kullanılabilir sınıflarda toplar.",
        "practiceQuestions": [
            "What problem does POM solve?",
            "Should a page object contain all assertions?",
            "How do you model reusable components?",
            "How does POM differ from Page Factory?",
            "What indicates an oversized page object?"
        ]
    },
    {
        "topicId": "M03-5",
        "concept": "Fixtures provision test dependencies and clean up resources in a controlled lifecycle.",
        "keyPoints": [
            "Setup",
            "Teardown",
            "Scope",
            "Data factories",
            "Isolation",
            "Cleanup"
        ],
        "explanation": "Fixtures provision test dependencies and clean up resources in a controlled lifecycle.\n\nWhat is a test data factory?\nA helper that creates valid or customized test records with sensible defaults.\n\nWhy avoid production customer data?\nIt can expose private information and create nondeterministic or unsafe test behavior.\n\nWhat is the difference between test and worker scope?\nTest scope creates a resource per test; worker scope shares it within a worker process.",
        "example": "Create a test record through an API before the UI test and remove it afterward.",
        "interviewAnswer": "Fixtures provision test dependencies and clean up resources in a controlled lifecycle. Reusable setup and teardown for resources required by tests.",
        "projectExperience": "Explain how authorized APIs and SQL helped prepare test data for your UI automation. Identify actual setup and cleanup responsibilities.",
        "turkishExplanation": "Fixture, testin ihtiyacı olan kaynakları hazırlayıp kullanım sonrası temizler.",
        "practiceQuestions": [
            "What is a test fixture?",
            "What is a test data factory?",
            "Why avoid production customer data?",
            "What is the difference between test and worker scope?",
            "How should cleanup handle failures?"
        ]
    },
    {
        "topicId": "M03-6",
        "concept": "Parallel execution runs independent tests concurrently to reduce elapsed time.",
        "keyPoints": [
            "Workers",
            "Isolation",
            "Unique data",
            "Resource limits",
            "Sharding"
        ],
        "explanation": "Parallel execution runs independent tests concurrently to reduce elapsed time.\n\nWhy do tests fail only in parallel?\nShared accounts, files, global state or resource contention can create race conditions.\n\nWhat is sharding?\nSplitting a test suite into subsets that run on separate machines or jobs.\n\nHow do you choose worker count?\nMeasure resource consumption and stability, then balance concurrency with infrastructure limits.",
        "example": "Run independent browser sessions with distinct test users across multiple workers.",
        "interviewAnswer": "Parallel execution runs independent tests concurrently to reduce elapsed time. Running multiple test cases simultaneously using separate threads, processes or environments.",
        "projectExperience": "Discuss your Selenium Grid parallel execution work, including how browser sessions and test data were separated. Verify exact configuration before the interview.",
        "turkishExplanation": "Paralel test, bağımsız senaryoların aynı anda çalıştırılmasıyla süreyi azaltır.",
        "practiceQuestions": [
            "What is parallel test execution?",
            "Why do tests fail only in parallel?",
            "What is sharding?",
            "How do you choose worker count?",
            "How can you diagnose a parallel-only failure?"
        ]
    },
    {
        "topicId": "M04-1",
        "concept": "TypeScript adds static type checking to JavaScript values and variables.",
        "keyPoints": [
            "let",
            "const",
            "string",
            "number",
            "boolean",
            "union",
            "unknown"
        ],
        "explanation": "TypeScript adds static type checking to JavaScript values and variables.\n\nWhat is a union type?\nA type that permits values from multiple specified types, such as string or number.\n\nHow do any and unknown differ?\nany disables most checking; unknown requires narrowing before use.\n\nWhat is type inference?\nThe compiler derives a type from expressions and contextual information.",
        "example": "Declare a test status as a union of allowed string values.",
        "interviewAnswer": "TypeScript adds static type checking to JavaScript values and variables. Use const when the binding will not be reassigned; object contents can still change.",
        "projectExperience": "Use a small TypeScript exercise or Interview Hub source code to demonstrate this concept. Practice example to adapt: Declare a test status as a union of allowed string values.",
        "turkishExplanation": "TypeScript, JavaScript değişkenlerine derleme zamanı tip kontrolü ekler.",
        "practiceQuestions": [
            "When should you use const instead of let?",
            "What is a union type?",
            "How do any and unknown differ?",
            "What is type inference?",
            "What is the difference between null and undefined?"
        ]
    },
    {
        "topicId": "M04-2",
        "concept": "Functions group reusable behavior and accept parameters and optional return values.",
        "keyPoints": [
            "Parameters",
            "Return types",
            "Default arguments",
            "Rest parameters",
            "Arrow functions"
        ],
        "explanation": "Functions group reusable behavior and accept parameters and optional return values.\n\nHow do optional and default parameters differ?\nAn optional parameter may be undefined; a default supplies a value when omitted or undefined.\n\nWhat is a rest parameter?\nIt collects remaining arguments into an array, such as ...values: number[].\n\nHow do arrow functions differ from regular functions?\nArrow functions capture lexical this and cannot be used as constructors.",
        "example": "Write a function that counts passed tests from boolean arguments.",
        "interviewAnswer": "Functions group reusable behavior and accept parameters and optional return values. Declare its type after a colon, such as status: number.",
        "projectExperience": "Use a small TypeScript exercise or Interview Hub source code to demonstrate this concept. Practice example to adapt: Write a function that counts passed tests from boolean arguments.",
        "turkishExplanation": "Fonksiyonlar tekrar kullanılabilir işlemleri, parametreleri ve dönüş değerlerini düzenler.",
        "practiceQuestions": [
            "How do you type a function parameter?",
            "How do optional and default parameters differ?",
            "What is a rest parameter?",
            "How do arrow functions differ from regular functions?",
            "What does void mean in a return type?"
        ]
    },
    {
        "topicId": "M04-3",
        "concept": "A callback is a function passed to another function to be invoked by that function.",
        "keyPoints": [
            "Function types",
            "Higher-order functions",
            "Synchronous callbacks",
            "Asynchronous callbacks",
            "Return values"
        ],
        "explanation": "A callback is a function passed to another function to be invoked by that function.\n\nAre callbacks always asynchronous?\nNo. Array map and filter call their callbacks synchronously.\n\nHow do you type a predicate callback?\nUse a function type such as (status: number) => boolean.\n\nWhat is a higher-order function?\nA function that accepts functions as arguments or returns a function.",
        "example": "Pass a predicate to filter failed tests from an array.",
        "interviewAnswer": "A callback is a function passed to another function to be invoked by that function. A function supplied as an argument for another function to call.",
        "projectExperience": "Demonstrate the callback passed to Array.filter in Interview Hub. Explain what the predicate returns and how filtering affects the question list.",
        "turkishExplanation": "Callback, başka bir fonksiyona parametre olarak verilen ve orada çağrılan fonksiyondur.",
        "practiceQuestions": [
            "What is a callback?",
            "Are callbacks always asynchronous?",
            "How do you type a predicate callback?",
            "What is a higher-order function?",
            "What happens if an async callback is passed to forEach?"
        ]
    },
    {
        "topicId": "M04-4",
        "concept": "A closure lets a function access bindings from the lexical environment where it was created.",
        "keyPoints": [
            "Lexical scope",
            "Captured bindings",
            "Private state",
            "Factory functions",
            "Lifetime"
        ],
        "explanation": "A closure lets a function access bindings from the lexical environment where it was created.\n\nWhy can a returned function remember local variables?\nIts closure keeps the required lexical environment accessible while the function remains reachable.\n\nDo closures capture only initial values?\nNo. They capture bindings, so updates to those bindings can be observed.\n\nHow can closures help automation?\nA factory can return a validator configured with an expected status or environment.",
        "example": "A createCounter function returns an increment function that remembers its count.",
        "interviewAnswer": "A closure lets a function access bindings from the lexical environment where it was created. A function together with access to its surrounding lexical bindings.",
        "projectExperience": "Use your counter or validator factory exercise. Explain the captured variable and why separate factory calls create separate state.",
        "turkishExplanation": "Closure, bir fonksiyonun oluşturulduğu dış kapsamdaki değişkenlere erişimini sürdürmesidir.",
        "practiceQuestions": [
            "What is a closure?",
            "Why can a returned function remember local variables?",
            "Do closures capture only initial values?",
            "How can closures help automation?",
            "What is a common closure pitfall?"
        ]
    },
    {
        "topicId": "M04-5",
        "concept": "A Promise represents the eventual fulfillment or rejection of an asynchronous operation.",
        "keyPoints": [
            "Pending",
            "Fulfilled",
            "Rejected",
            "then",
            "catch",
            "Promise.all"
        ],
        "explanation": "A Promise represents the eventual fulfillment or rejection of an asynchronous operation.\n\nWhat does then return?\nA new promise whose outcome depends on the callback and any returned value or promise.\n\nHow do Promise.all and allSettled differ?\nall rejects when an input rejects; allSettled waits for every outcome.\n\nHow do you handle a rejected promise?\nUse catch or try/catch around an awaited promise.",
        "example": "Run several independent mock API checks and collect their results.",
        "interviewAnswer": "A Promise represents the eventual fulfillment or rejection of an asynchronous operation. Pending, fulfilled and rejected.",
        "projectExperience": "Use a small TypeScript exercise or Interview Hub source code to demonstrate this concept. Practice example to adapt: Run several independent mock API checks and collect their results.",
        "turkishExplanation": "Promise, asenkron bir işlemin gelecekteki başarı veya hata sonucunu temsil eder.",
        "practiceQuestions": [
            "What are the states of a promise?",
            "What does then return?",
            "How do Promise.all and allSettled differ?",
            "How do you handle a rejected promise?",
            "Does Promise.all start operations itself?"
        ]
    },
    {
        "topicId": "M04-6",
        "concept": "Async and await express promise-based workflows with sequential-looking control flow.",
        "keyPoints": [
            "Async functions",
            "Await",
            "try/catch",
            "Concurrency",
            "Event loop"
        ],
        "explanation": "Async and await express promise-based workflows with sequential-looking control flow.\n\nDoes await block the JavaScript thread?\nNo. It suspends the current async function while other event-loop work can proceed.\n\nHow do you run independent async operations concurrently?\nCreate their promises together and await Promise.all when fail-fast behavior is suitable.\n\nWhat happens if you forget await in a test?\nThe test may finish or continue before the operation completes, leading to incorrect results or unhandled errors.",
        "example": "Await navigation, clicking and an assertion in a Playwright test.",
        "interviewAnswer": "Async and await express promise-based workflows with sequential-looking control flow. It always returns a promise, wrapping ordinary return values and thrown errors.",
        "projectExperience": "Use a small TypeScript exercise or Interview Hub source code to demonstrate this concept. Practice example to adapt: Await navigation, clicking and an assertion in a Playwright test.",
        "turkishExplanation": "Async/await, Promise tabanlı işlemleri okunabilir bir sırada yazmayı sağlar.",
        "practiceQuestions": [
            "What does an async function return?",
            "Does await block the JavaScript thread?",
            "How do you run independent async operations concurrently?",
            "What happens if you forget await in a test?",
            "How do you catch errors from await?"
        ]
    },
    {
        "topicId": "M04-7",
        "concept": "Object-oriented programming organizes behavior and data around objects and abstractions.",
        "keyPoints": [
            "Classes",
            "Encapsulation",
            "Inheritance",
            "Polymorphism",
            "Interfaces",
            "Composition"
        ],
        "explanation": "Object-oriented programming organizes behavior and data around objects and abstractions.\n\nHow does an interface differ from a class?\nAn interface describes a type contract; a class defines runtime construction and behavior.\n\nWhat is polymorphism?\nUsing different implementations through a shared interface or base type.\n\nWhy prefer composition in many framework designs?\nIt combines focused behaviors without forcing rigid inheritance hierarchies.",
        "example": "A page object keeps locators private and exposes meaningful actions.",
        "interviewAnswer": "Object-oriented programming organizes behavior and data around objects and abstractions. Keeping implementation details behind a controlled public interface.",
        "projectExperience": "Use a small TypeScript exercise or Interview Hub source code to demonstrate this concept. Practice example to adapt: A page object keeps locators private and exposes meaningful actions.",
        "turkishExplanation": "OOP, veri ve davranışı nesnelerle düzenleyen programlama yaklaşımıdır.",
        "practiceQuestions": [
            "What is encapsulation?",
            "How does an interface differ from a class?",
            "What is polymorphism?",
            "Why prefer composition in many framework designs?",
            "What is the difference between private and public members?"
        ]
    },
    {
        "topicId": "M04-8",
        "concept": "Collections organize multiple values and provide operations for lookup, transformation and aggregation.",
        "keyPoints": [
            "Array",
            "map",
            "filter",
            "reduce",
            "find",
            "Set",
            "Map"
        ],
        "explanation": "Collections organize multiple values and provide operations for lookup, transformation and aggregation.\n\nWhat does find return if nothing matches?\nundefined.\n\nWhen is Set useful?\nWhen you need unique values or efficient membership checks.\n\nHow does Map differ from a plain object?\nMap accepts keys of arbitrary types and provides explicit collection methods.",
        "example": "Filter failed test results and group counts by status.",
        "interviewAnswer": "Collections organize multiple values and provide operations for lookup, transformation and aggregation. map transforms each item; filter retains items meeting a predicate.",
        "projectExperience": "Use Interview Hub question filtering and mastered-topic calculations as examples of filter, map and aggregation.",
        "turkishExplanation": "Diziler ve koleksiyonlar birden fazla veriyi saklar ve işlemeyi kolaylaştırır.",
        "practiceQuestions": [
            "How do map and filter differ?",
            "What does find return if nothing matches?",
            "When is Set useful?",
            "How does Map differ from a plain object?",
            "What does reduce do?"
        ]
    },
    {
        "topicId": "M05-1",
        "concept": "Playwright controls supported browser engines through its automation layer; Playwright Test adds a test runner.",
        "keyPoints": [
            "Chromium",
            "Firefox",
            "WebKit",
            "Browser",
            "BrowserContext",
            "Page"
        ],
        "explanation": "Playwright controls supported browser engines through its automation layer; Playwright Test adds a test runner.\n\nWhich browser engines does Playwright support?\nChromium, Firefox and WebKit; WebKit testing is not identical to testing installed Safari.\n\nWhy are browser contexts useful?\nThey isolate cookies and storage while allowing efficient independent sessions within one browser.\n\nHow does Playwright differ from Selenium?\nPlaywright provides integrated browser automation features and a runner; Selenium implements WebDriver-based browser automation with a broad ecosystem.",
        "example": "Start a browser, create two isolated contexts and open a page in each.",
        "interviewAnswer": "Playwright controls supported browser engines through its automation layer; Playwright Test adds a test runner. A browser is the engine instance; a context is an isolated session; a page is a tab-like document container.",
        "projectExperience": "Present Playwright as a skill you are developing. Contrast isolated contexts with your Selenium experience without claiming production Playwright usage.",
        "turkishExplanation": "Playwright, tarayıcı motorlarını otomasyon katmanıyla kontrol eder; context izolasyon sağlar.",
        "practiceQuestions": [
            "What are browser, context and page?",
            "Which browser engines does Playwright support?",
            "Why are browser contexts useful?",
            "How does Playwright differ from Selenium?",
            "What is headless mode?"
        ]
    },
    {
        "topicId": "M05-2",
        "concept": "Locators describe how to find elements when actions or assertions run.",
        "keyPoints": [
            "getByRole",
            "getByLabel",
            "getByTestId",
            "Chaining",
            "Strictness"
        ],
        "explanation": "Locators describe how to find elements when actions or assertions run.\n\nWhen is getByTestId appropriate?\nWhen a stable explicit test contract is needed and user-facing locators are impractical.\n\nWhat is locator strictness?\nSingle-element operations fail when multiple elements match instead of silently choosing one.\n\nHow do you narrow a locator?\nChain locators or filter by text or nested elements within an appropriate scope.",
        "example": "Locate the Show Answer button by its accessible role and name.",
        "interviewAnswer": "Locators describe how to find elements when actions or assertions run. It targets user-facing semantics and accessible names rather than fragile implementation details.",
        "projectExperience": "Use the Interview Hub Show Answer button as a practice example of an accessible role locator.",
        "turkishExplanation": "Locator, işlem veya assertion anında ilgili elementi bulmayı sağlayan tanımdır.",
        "practiceQuestions": [
            "Why prefer getByRole for a button?",
            "When is getByTestId appropriate?",
            "What is locator strictness?",
            "How do you narrow a locator?",
            "How do locators differ from element handles?"
        ]
    },
    {
        "topicId": "M05-3",
        "concept": "Assertions compare observed application behavior with expected outcomes.",
        "keyPoints": [
            "Web-first assertions",
            "Retrying",
            "Visibility",
            "Text",
            "Count",
            "Soft assertions"
        ],
        "explanation": "Assertions compare observed application behavior with expected outcomes.\n\nHow do you assert an element's text?\nUse await expect(locator).toHaveText(expected) for the intended exact or pattern match.\n\nWhy use toBeVisible instead of a raw isVisible check?\ntoBeVisible retries, while isVisible returns the current visibility without that assertion retry loop.\n\nWhat is a soft assertion?\nA recorded assertion failure that allows further test statements to execute while still failing the test.",
        "example": "After Show Answer, assert that the answer region becomes visible.",
        "interviewAnswer": "Assertions compare observed application behavior with expected outcomes. An assertion on a locator that retries until the expected condition holds or times out.",
        "projectExperience": "Use an answer-visibility assertion in Interview Hub as a planned or verified example according to your actual test results.",
        "turkishExplanation": "Assertion, beklenen ve gerçek davranışın karşılaştırılmasıdır.",
        "practiceQuestions": [
            "What is a web-first assertion?",
            "How do you assert an element's text?",
            "Why use toBeVisible instead of a raw isVisible check?",
            "What is a soft assertion?",
            "What makes an assertion meaningful?"
        ]
    },
    {
        "topicId": "M05-4",
        "concept": "Playwright performs action-specific readiness checks before many interactions.",
        "keyPoints": [
            "Visibility",
            "Stability",
            "Receives events",
            "Enabled",
            "Timeouts"
        ],
        "explanation": "Playwright performs action-specific readiness checks before many interactions.\n\nWhy avoid fixed sleeps?\nThey waste time when the app is fast and fail when the app needs longer than expected.\n\nDoes auto-waiting guarantee business data is ready?\nNo. Assert the business condition or wait for the specific relevant event.\n\nWhen should force be avoided?\nWhen it bypasses a meaningful actionability condition and hides a real usability problem.",
        "example": "Click a button that becomes enabled after data loads without a fixed sleep.",
        "interviewAnswer": "Playwright performs action-specific readiness checks before many interactions. That one element resolves and is visible, stable, enabled and able to receive events.",
        "projectExperience": "Use a local Playwright practice test; distinguish learning projects from professional experience. Practice example to adapt: Click a button that becomes enabled after data loads without a fixed sleep.",
        "turkishExplanation": "Auto-waiting, işlem öncesinde elementin uygun duruma gelmesini bekler.",
        "practiceQuestions": [
            "What does Playwright check before a typical click?",
            "Why avoid fixed sleeps?",
            "Does auto-waiting guarantee business data is ready?",
            "When should force be avoided?",
            "How do you wait for a dynamic status?"
        ]
    },
    {
        "topicId": "M05-5",
        "concept": "Playwright Test fixtures manage dependencies and their setup and teardown.",
        "keyPoints": [
            "page",
            "context",
            "browser",
            "test.extend",
            "Test scope",
            "Worker scope"
        ],
        "explanation": "Playwright Test fixtures manage dependencies and their setup and teardown.\n\nHow do you create a custom fixture?\nUse test.extend with typed fixture definitions and provide resources through use.\n\nWhere should fixture cleanup happen?\nAfter await use(resource), using appropriate cleanup safeguards such as finally where needed.\n\nWhen choose a worker-scoped fixture?\nFor expensive resources safely shared by tests in the same worker.",
        "example": "Extend a test with a LoginPage object initialized using the page fixture.",
        "interviewAnswer": "Playwright Test fixtures manage dependencies and their setup and teardown. A page associated with an isolated test context managed by the test runner.",
        "projectExperience": "Use a local Playwright practice test; distinguish learning projects from professional experience. Practice example to adapt: Extend a test with a LoginPage object initialized using the page fixture.",
        "turkishExplanation": "Fixture, test bağımlılıklarını belirli bir yaşam döngüsüyle sağlar.",
        "practiceQuestions": [
            "What does the built-in page fixture provide?",
            "How do you create a custom fixture?",
            "Where should fixture cleanup happen?",
            "When choose a worker-scoped fixture?",
            "How do fixtures differ from beforeEach?"
        ]
    },
    {
        "topicId": "M05-6",
        "concept": "Playwright configuration defines common test execution settings and project variants.",
        "keyPoints": [
            "baseURL",
            "testDir",
            "projects",
            "retries",
            "workers",
            "use",
            "reporter"
        ],
        "explanation": "Playwright configuration defines common test execution settings and project variants.\n\nWhat are projects in Playwright Test?\nNamed configurations that can run tests with different browsers, devices or settings.\n\nWhat is the difference between test timeout and assertion timeout?\nOne limits test execution; the other limits a retrying assertion unless overridden.\n\nWhat are retries for?\nRe-running a failed test to collect evidence or mitigate transient failures, not replacing root-cause fixes.",
        "example": "Configure desktop browser projects and a local web server for the interview app.",
        "interviewAnswer": "Playwright configuration defines common test execution settings and project variants. It resolves relative navigation and applicable request URLs against a configured base address.",
        "projectExperience": "Explain your local Playwright configuration practice. Distinguish proposed browser projects from tests you have actually executed.",
        "turkishExplanation": "Config dosyası testlerin ortamını, tarayıcısını ve yürütme ayarlarını belirler.",
        "practiceQuestions": [
            "What is baseURL used for?",
            "What are projects in Playwright Test?",
            "What is the difference between test timeout and assertion timeout?",
            "What are retries for?",
            "What does webServer configuration do?"
        ]
    },
    {
        "topicId": "M05-7",
        "concept": "Network APIs allow tests to observe and substitute HTTP behavior in controlled environments.",
        "keyPoints": [
            "request",
            "response",
            "route",
            "fulfill",
            "continue",
            "waitForResponse"
        ],
        "explanation": "Network APIs allow tests to observe and substitute HTTP behavior in controlled environments.\n\nHow do fulfill and continue differ?\nfulfill supplies a response; continue sends the request onward to the network.\n\nHow do you avoid missing a fast response?\nCreate the waitForResponse promise before triggering the action, then await it.\n\nWhat is a tradeoff of mocked responses?\nThey increase determinism but do not verify that the actual service and UI integrate correctly.",
        "example": "Mock an unavailable search service to verify an error state reliably.",
        "interviewAnswer": "Network APIs allow tests to observe and substitute HTTP behavior in controlled environments. Registering a handler to intercept matching network requests and decide how to process them.",
        "projectExperience": "Use a local Playwright practice test; distinguish learning projects from professional experience. Practice example to adapt: Mock an unavailable search service to verify an error state reliably.",
        "turkishExplanation": "Network interception, ağ isteklerini gözlemleme ve test ortamında yanıtları kontrol etmeyi sağlar.",
        "practiceQuestions": [
            "What is page.route used for?",
            "How do fulfill and continue differ?",
            "How do you avoid missing a fast response?",
            "What is a tradeoff of mocked responses?",
            "When should you use a real backend in E2E tests?"
        ]
    },
    {
        "topicId": "M05-8",
        "concept": "Reports and artifacts explain test outcomes and help diagnose failures.",
        "keyPoints": [
            "HTML report",
            "Trace",
            "Screenshot",
            "Video",
            "CI artifacts",
            "Flakiness"
        ],
        "explanation": "Reports and artifacts explain test outcomes and help diagnose failures.\n\nWhat does a Playwright trace provide?\nRecorded actions and supporting context such as snapshots and network details, depending on settings.\n\nWhen should traces be collected?\nOn failures or retries to balance diagnostic value with runtime and storage overhead.\n\nWhat is a flaky test?\nA test that sometimes passes and sometimes fails without a relevant intentional change.",
        "example": "Open a trace from a failed filter test to inspect actions and DOM snapshots.",
        "interviewAnswer": "Reports and artifacts explain test outcomes and help diagnose failures. A navigable report showing test results, failures and available attachments.",
        "projectExperience": "Use a local Playwright practice test; distinguish learning projects from professional experience. Practice example to adapt: Open a trace from a failed filter test to inspect actions and DOM snapshots.",
        "turkishExplanation": "Raporlama, test sonuçlarını ve hata analizinde kullanılacak kanıtları sunar.",
        "practiceQuestions": [
            "What is the HTML reporter?",
            "What does a Playwright trace provide?",
            "When should traces be collected?",
            "What is a flaky test?",
            "How should CI preserve test evidence?"
        ]
    },
    {
        "topicId": "M06-1",
        "concept": "Java is a statically typed language commonly used for object-oriented test automation.",
        "keyPoints": [
            "Types",
            "Classes",
            "Collections",
            "Exceptions",
            "Generics",
            "Methods"
        ],
        "explanation": "Java is a statically typed language commonly used for object-oriented test automation.\n\nWhat is the difference between checked and unchecked exceptions?\nChecked exceptions generally require handling or declaration; unchecked exceptions do not have that compile-time requirement.\n\nWhy use generics?\nThey provide compile-time type safety for reusable classes and methods.\n\nHow do ArrayList and HashSet differ?\nArrayList preserves list order and duplicates; HashSet stores unique elements without guaranteed iteration order.",
        "example": "Create a typed list of test results and count those that passed.",
        "interviewAnswer": "Java is a statically typed language commonly used for object-oriented test automation. == compares references; equals may compare logical equality when implemented appropriately.",
        "projectExperience": "Discuss Java as the language you used for Selenium automation. Choose a specific collection or exception-handling example you remember.",
        "turkishExplanation": "Java, statik tipli ve otomasyon projelerinde sık kullanılan bir programlama dilidir.",
        "practiceQuestions": [
            "How do == and equals differ for Java objects?",
            "What is the difference between checked and unchecked exceptions?",
            "Why use generics?",
            "How do ArrayList and HashSet differ?",
            "What does final mean on a variable?"
        ]
    },
    {
        "topicId": "M06-2",
        "concept": "Selenium WebDriver automates browser interactions using browser-specific implementations of WebDriver commands.",
        "keyPoints": [
            "Driver",
            "Session",
            "By",
            "WebElement",
            "Navigation",
            "Quit"
        ],
        "explanation": "Selenium WebDriver automates browser interactions using browser-specific implementations of WebDriver commands.\n\nWhat is the difference between close and quit?\nclose closes the current window; quit ends the session and closes associated windows.\n\nWhat causes a stale element reference?\nA stored element reference no longer points to an element in the current DOM or context.\n\nHow should you choose Selenium locators?\nPrefer stable IDs or meaningful attributes and scoped CSS selectors over fragile absolute paths.",
        "example": "Open a local test page, find a form field and verify the submitted result.",
        "interviewAnswer": "Selenium WebDriver automates browser interactions using browser-specific implementations of WebDriver commands. A browser automation API and implementation ecosystem based on the WebDriver standard.",
        "projectExperience": "Describe your Selenium WebDriver work on TD Active Trader and a real browser interaction. Avoid disclosing proprietary selectors or URLs.",
        "turkishExplanation": "WebDriver, tarayıcı ile standart otomasyon komutları üzerinden etkileşim kurar.",
        "practiceQuestions": [
            "What is Selenium WebDriver?",
            "What is the difference between close and quit?",
            "What causes a stale element reference?",
            "How should you choose Selenium locators?",
            "How do you switch to a new window?"
        ]
    },
    {
        "topicId": "M06-3",
        "concept": "Waits synchronize automated actions with browser or application readiness.",
        "keyPoints": [
            "Explicit wait",
            "Implicit wait",
            "ExpectedConditions",
            "Polling",
            "Timeouts"
        ],
        "explanation": "Waits synchronize automated actions with browser or application readiness.\n\nWhat is an implicit wait?\nA session setting that affects how long element searches retry before failing.\n\nWhy avoid mixing implicit and explicit waits?\nTheir interaction can make actual waiting times difficult to predict.\n\nWhen is a fluent wait useful?\nWhen you need customized polling intervals, timeouts or ignored exceptions.",
        "example": "Wait until a result message is visible after a form submission.",
        "interviewAnswer": "Waits synchronize automated actions with browser or application readiness. Polling for a specified condition until it succeeds or a timeout occurs.",
        "projectExperience": "Choose a real Selenium synchronization problem and explain the condition you waited for; do not invent the original failure.",
        "turkishExplanation": "Wait mekanizmaları, otomasyonu uygulamanın hazır olma durumuyla senkronize eder.",
        "practiceQuestions": [
            "What is an explicit wait?",
            "What is an implicit wait?",
            "Why avoid mixing implicit and explicit waits?",
            "When is a fluent wait useful?",
            "How do you wait for a dynamic element safely?"
        ]
    },
    {
        "topicId": "M06-4",
        "concept": "TestNG provides Java test discovery, lifecycle hooks, parameterization and suite configuration.",
        "keyPoints": [
            "@Test",
            "@BeforeMethod",
            "@AfterMethod",
            "DataProvider",
            "Groups",
            "Listeners"
        ],
        "explanation": "TestNG provides Java test discovery, lifecycle hooks, parameterization and suite configuration.\n\nWhat is @DataProvider used for?\nProviding parameter sets to test methods for separate invocations.\n\nWhy use TestNG groups?\nTo organize tests and selectively run suites such as smoke or regression.\n\nWhat is a TestNG listener?\nA callback mechanism that observes lifecycle events and supports reporting or other integrations.",
        "example": "Parameterize a Java test with expected validation outcomes for multiple inputs.",
        "interviewAnswer": "TestNG provides Java test discovery, lifecycle hooks, parameterization and suite configuration. Runs before each applicable test method invocation.",
        "projectExperience": "Choose a relevant Selenium Java example you personally implemented or a clearly labeled practice example. Practice example to adapt: Parameterize a Java test with expected validation outcomes for multiple inputs.",
        "turkishExplanation": "TestNG, Java testlerinin yürütülmesi, gruplandırılması ve veriyle parametrelenmesini sağlar.",
        "practiceQuestions": [
            "What does @BeforeMethod do?",
            "What is @DataProvider used for?",
            "Why use TestNG groups?",
            "What is a TestNG listener?",
            "How can parallel TestNG tests remain reliable?"
        ]
    },
    {
        "topicId": "M06-5",
        "concept": "Cucumber connects behavior examples written in Gherkin to executable step definitions.",
        "keyPoints": [
            "Feature",
            "Scenario",
            "Scenario Outline",
            "Examples",
            "Hooks",
            "Tags"
        ],
        "explanation": "Cucumber connects behavior examples written in Gherkin to executable step definitions.\n\nWhat is a Scenario Outline?\nA scenario template executed with rows from an Examples table.\n\nWhat are Cucumber hooks?\nLifecycle callbacks used for supporting setup or teardown around scenarios or steps.\n\nWhat are tags useful for?\nSelecting subsets of scenarios and applying conditional hooks or execution settings.",
        "example": "Describe a search scenario with a Given state, When action and Then outcome.",
        "interviewAnswer": "Cucumber connects behavior examples written in Gherkin to executable step definitions. A structured language for expressing behavior examples in features and scenarios.",
        "projectExperience": "Choose a relevant Selenium Java example you personally implemented or a clearly labeled practice example. Practice example to adapt: Describe a search scenario with a Given state, When action and Then outcome.",
        "turkishExplanation": "Cucumber, Gherkin ile yazılan senaryoları çalışan test koduna bağlar.",
        "practiceQuestions": [
            "What is Gherkin?",
            "What is a Scenario Outline?",
            "What are Cucumber hooks?",
            "What are tags useful for?",
            "How do you prevent step-definition ambiguity?"
        ]
    },
    {
        "topicId": "M06-6",
        "concept": "Selenium Grid distributes browser sessions across available execution nodes.",
        "keyPoints": [
            "RemoteWebDriver",
            "Capabilities",
            "Nodes",
            "Sessions",
            "Concurrency"
        ],
        "explanation": "Selenium Grid distributes browser sessions across available execution nodes.\n\nWhat is RemoteWebDriver used for?\nCreating and controlling a WebDriver session on a remote endpoint.\n\nHow does Grid select a node?\nIt matches requested capabilities against available compatible slots and session capacity.\n\nDoes Grid make an individual test faster?\nNot necessarily; it mainly reduces suite duration through concurrent and distributed execution.",
        "example": "Run independent Java browser tests across browser versions using remote sessions.",
        "interviewAnswer": "Selenium Grid distributes browser sessions across available execution nodes. Infrastructure for routing WebDriver sessions to suitable remote browser execution resources.",
        "projectExperience": "Discuss your Selenium Grid experience and the browser coverage you actually ran. Explain the benefits of parallel execution without guessing duration improvements.",
        "turkishExplanation": "Selenium Grid, tarayıcı oturumlarını uygun test makinelerine dağıtır.",
        "practiceQuestions": [
            "What is Selenium Grid?",
            "What is RemoteWebDriver used for?",
            "How does Grid select a node?",
            "Does Grid make an individual test faster?",
            "How do you troubleshoot a queued session?"
        ]
    },
    {
        "topicId": "M07-1",
        "concept": "REST is an architectural style for distributed systems; SOAP is a messaging protocol with XML envelopes.",
        "keyPoints": [
            "Resources",
            "Statelessness",
            "HTTP semantics",
            "SOAP envelope",
            "WSDL",
            "Contracts"
        ],
        "explanation": "REST is an architectural style for distributed systems; SOAP is a messaging protocol with XML envelopes.\n\nWhat is statelessness in REST?\nEach request carries the context needed to process it without relying on server-side client session state.\n\nWhat is SOAP?\nA protocol for exchanging structured XML messages using an envelope and defined processing rules.\n\nWhat is WSDL?\nA machine-readable description of a web service contract, including operations and messages.",
        "example": "Compare a JSON resource endpoint with a SOAP operation defined by a service contract.",
        "interviewAnswer": "REST is an architectural style for distributed systems; SOAP is a messaging protocol with XML envelopes. No. REST can use different representations, although JSON is common in HTTP APIs.",
        "projectExperience": "Discuss an authorized API interaction used in your test framework. Describe the contract in general terms, avoiding internal endpoints.",
        "turkishExplanation": "REST mimari yaklaşımdır; SOAP ise XML mesajlaşma protokolüdür.",
        "practiceQuestions": [
            "Does REST require JSON?",
            "What is statelessness in REST?",
            "What is SOAP?",
            "What is WSDL?",
            "How do you test an API contract?"
        ]
    },
    {
        "topicId": "M07-2",
        "concept": "HTTP methods express the intended semantics of a request to a resource.",
        "keyPoints": [
            "GET",
            "POST",
            "PUT",
            "PATCH",
            "DELETE",
            "Safe",
            "Idempotent"
        ],
        "explanation": "HTTP methods express the intended semantics of a request to a resource.\n\nWhat is a safe HTTP method?\nA method with semantics intended to be read-only, such as GET or HEAD.\n\nWhat is idempotency?\nRepeating an identical request has the same intended effect as making it once.\n\nIs DELETE idempotent?\nIts semantics are idempotent; repeated calls may return different status codes.",
        "example": "Create, read, update and delete a fictional study note through a local API.",
        "interviewAnswer": "HTTP methods express the intended semantics of a request to a resource. PUT requests creation or replacement of the target representation; PATCH applies a partial modification described by a patch document.",
        "projectExperience": "Use a local or authorized API test example; omit internal URLs, credentials and customer data. Practice example to adapt: Create, read, update and delete a fictional study note through a local API.",
        "turkishExplanation": "HTTP metodları kaynağa yönelik istenen işlemin anlamını belirtir.",
        "practiceQuestions": [
            "What is the difference between PUT and PATCH?",
            "What is a safe HTTP method?",
            "What is idempotency?",
            "Is DELETE idempotent?",
            "Is POST always non-idempotent in practice?"
        ]
    },
    {
        "topicId": "M07-3",
        "concept": "HTTP status codes communicate the general outcome of a request.",
        "keyPoints": [
            "2xx success",
            "3xx redirection",
            "4xx client errors",
            "5xx server errors",
            "Error body"
        ],
        "explanation": "HTTP status codes communicate the general outcome of a request.\n\nWhat does 202 Accepted mean?\nThe request was accepted for processing, but processing is not necessarily complete.\n\nHow do 401 and 403 differ?\n401 indicates missing or invalid authentication credentials; 403 indicates the server refuses the request.\n\nWhat does 409 Conflict represent?\nThe request conflicts with the current state of the target resource.",
        "example": "Verify a note creation returns the expected success code and invalid data returns a documented client error.",
        "interviewAnswer": "HTTP status codes communicate the general outcome of a request. 200 indicates success; 201 indicates one or more resources were created.",
        "projectExperience": "Use a local or authorized API test example; omit internal URLs, credentials and customer data. Practice example to adapt: Verify a note creation returns the expected success code and invalid data returns a documented client error.",
        "turkishExplanation": "HTTP durum kodları isteğin sonucunu standart kategorilerle açıklar.",
        "practiceQuestions": [
            "How do 200 and 201 differ?",
            "What does 202 Accepted mean?",
            "How do 401 and 403 differ?",
            "What does 409 Conflict represent?",
            "How do 500 and 503 differ?"
        ]
    },
    {
        "topicId": "M07-4",
        "concept": "Authentication establishes identity; authorization determines permitted actions.",
        "keyPoints": [
            "Credentials",
            "Bearer token",
            "Session",
            "Permissions",
            "Expiry",
            "Secret handling"
        ],
        "explanation": "Authentication establishes identity; authorization determines permitted actions.\n\nWhat is a bearer token?\nA credential that grants access to the party presenting it, subject to the service's checks.\n\nWhat should API authentication tests cover?\nValid, missing, expired and invalid test credentials plus permitted and denied operations.\n\nWhy should credentials not appear in logs?\nLogs and artifacts may be accessible to others; credentials must remain protected.",
        "example": "Use separate test users with different permissions to verify access to fictional notes.",
        "interviewAnswer": "Authentication establishes identity; authorization determines permitted actions. Authentication determines who the caller is; authorization determines what the caller may do.",
        "projectExperience": "Explain authentication-related test setup only at a high level and never share tokens, credentials or internal authentication details.",
        "turkishExplanation": "Authentication kimliği doğrular; authorization erişim yetkilerini belirler.",
        "practiceQuestions": [
            "How do authentication and authorization differ?",
            "What is a bearer token?",
            "What should API authentication tests cover?",
            "Why should credentials not appear in logs?",
            "What is token expiry?"
        ]
    },
    {
        "topicId": "M07-5",
        "concept": "Postman helps construct, send, organize and test API requests.",
        "keyPoints": [
            "Collections",
            "Environments",
            "Variables",
            "Pre-request scripts",
            "Assertions",
            "Collection runs"
        ],
        "explanation": "Postman helps construct, send, organize and test API requests.\n\nWhat is an environment variable?\nA named value used to configure requests for a particular environment.\n\nWhat can a post-response script verify?\nStatus codes, response fields, schemas and other expected outcomes.\n\nWhy parameterize the base URL?\nThe same collection can run against approved development and test environments without rewriting endpoints.",
        "example": "Create a collection for a local notes API and check response bodies and codes.",
        "interviewAnswer": "Postman helps construct, send, organize and test API requests. An organized group of requests and associated scripts or configuration.",
        "projectExperience": "Use a local or authorized API test example; omit internal URLs, credentials and customer data. Practice example to adapt: Create a collection for a local notes API and check response bodies and codes.",
        "turkishExplanation": "Postman, API isteklerini düzenleme, gönderme ve doğrulama aracıdır.",
        "practiceQuestions": [
            "What is a Postman collection?",
            "What is an environment variable?",
            "What can a post-response script verify?",
            "Why parameterize the base URL?",
            "How do you manage sensitive variables?"
        ]
    },
    {
        "topicId": "M07-6",
        "concept": "REST Assured is a Java library for expressing HTTP API tests and validating responses.",
        "keyPoints": [
            "given",
            "when",
            "then",
            "RequestSpecification",
            "Response",
            "JSON path"
        ],
        "explanation": "REST Assured is a Java library for expressing HTTP API tests and validating responses.\n\nWhat are the roles of given, when and then in REST Assured?\nRequest setup, request execution and response validation.\n\nWhy use a RequestSpecification?\nIt centralizes reusable request settings such as base URI and content type.\n\nWhat is JSON path useful for?\nSelecting particular values from structured JSON responses for assertions.",
        "example": "Send a request to a local test API and verify status and returned note title.",
        "interviewAnswer": "REST Assured is a Java library for expressing HTTP API tests and validating responses. Automating HTTP API requests and response assertions in Java tests.",
        "projectExperience": "Connect REST Assured to your Java API-testing practice. Do not claim it was used at TD unless you can confirm that.",
        "turkishExplanation": "REST Assured, Java ile API isteklerini gönderip yanıtlarını doğrulamayı sağlar.",
        "practiceQuestions": [
            "What is REST Assured used for?",
            "What are the roles of given, when and then in REST Assured?",
            "Why use a RequestSpecification?",
            "What is JSON path useful for?",
            "How do you test a creation endpoint?"
        ]
    },
    {
        "topicId": "M08-1",
        "concept": "CRUD represents common data operations: create, read, update and delete.",
        "keyPoints": [
            "INSERT",
            "SELECT",
            "UPDATE",
            "DELETE",
            "WHERE",
            "Transactions"
        ],
        "explanation": "CRUD represents common data operations: create, read, update and delete.\n\nWhy is WHERE important for UPDATE and DELETE?\nIt limits affected rows to the intended records rather than changing all rows.\n\nWhat is a primary key?\nA unique, non-null identifier for a row or combination of columns.\n\nHow do you verify an update?\nRead the intended row afterward and compare changed and unaffected fields with expectations.",
        "example": "Insert a test study note, read it, update it and remove it in a sandbox database.",
        "interviewAnswer": "CRUD represents common data operations: create, read, update and delete. INSERT, SELECT, UPDATE and DELETE.",
        "projectExperience": "Use a real authorized SQL test-data setup example. Discuss how you restricted the operation to test records and verified the outcome.",
        "turkishExplanation": "CRUD, kayıt oluşturma, okuma, güncelleme ve silme işlemlerini ifade eder.",
        "practiceQuestions": [
            "Which SQL statements implement CRUD?",
            "Why is WHERE important for UPDATE and DELETE?",
            "What is a primary key?",
            "How do you verify an update?",
            "Why use transactions in test setup?"
        ]
    },
    {
        "topicId": "M08-2",
        "concept": "SQL joins combine rows from tables according to a relationship or join condition.",
        "keyPoints": [
            "INNER JOIN",
            "LEFT JOIN",
            "RIGHT JOIN",
            "FULL OUTER JOIN",
            "CROSS JOIN"
        ],
        "explanation": "SQL joins combine rows from tables according to a relationship or join condition.\n\nWhat causes duplicated rows after a join?\nOne-to-many or many-to-many matches can produce multiple output rows per source row.\n\nWhat is a self join?\nJoining a table to itself with aliases to compare related rows.\n\nHow can a WHERE predicate affect a LEFT JOIN?\nA predicate rejecting null right-side values can remove unmatched rows, effectively narrowing the result.",
        "example": "Join topics to study notes while retaining topics without notes using LEFT JOIN.",
        "interviewAnswer": "SQL joins combine rows from tables according to a relationship or join condition. INNER returns matching rows; LEFT also retains unmatched left rows with null right-side values.",
        "projectExperience": "Use a sandbox SQL example or a verified test-data task; avoid sharing proprietary schemas. Practice example to adapt: Join topics to study notes while retaining topics without notes using LEFT JOIN.",
        "turkishExplanation": "JOIN, tabloları ortak ilişki veya koşula göre birleştirir.",
        "practiceQuestions": [
            "How do INNER and LEFT JOIN differ?",
            "What causes duplicated rows after a join?",
            "What is a self join?",
            "How can a WHERE predicate affect a LEFT JOIN?",
            "What is a CROSS JOIN?"
        ]
    },
    {
        "topicId": "M08-3",
        "concept": "A subquery is a query nested within another SQL statement.",
        "keyPoints": [
            "Scalar subquery",
            "IN",
            "EXISTS",
            "Correlated subquery",
            "NULL semantics"
        ],
        "explanation": "A subquery is a query nested within another SQL statement.\n\nWhat does EXISTS check?\nWhether a subquery returns at least one row.\n\nWhat is a correlated subquery?\nA nested query that references columns from an outer query.\n\nWhy can NOT IN with NULL be surprising?\nSQL three-valued logic can make comparisons unknown and exclude rows unexpectedly.",
        "example": "Find modules that have at least one mastered topic using EXISTS.",
        "interviewAnswer": "A subquery is a query nested within another SQL statement. A subquery expected to produce one column and at most one row, yielding null if no row exists in common SQL systems.",
        "projectExperience": "Use a sandbox SQL example or a verified test-data task; avoid sharing proprietary schemas. Practice example to adapt: Find modules that have at least one mastered topic using EXISTS.",
        "turkishExplanation": "Alt sorgu, başka bir SQL sorgusunun içinde kullanılan sorgudur.",
        "practiceQuestions": [
            "What is a scalar subquery?",
            "What does EXISTS check?",
            "What is a correlated subquery?",
            "Why can NOT IN with NULL be surprising?",
            "When might a join be preferable?"
        ]
    },
    {
        "topicId": "M08-4",
        "concept": "A common table expression names a query result for use within a SQL statement.",
        "keyPoints": [
            "WITH",
            "Named intermediate result",
            "Readability",
            "Recursive CTE",
            "Query scope"
        ],
        "explanation": "A common table expression names a query result for use within a SQL statement.\n\nWhy use a CTE?\nTo separate complex logic into readable steps and reuse named query expressions within a statement.\n\nIs a CTE permanently stored?\nNo. A normal CTE is scoped to its statement; it is not a persistent table.\n\nWhat is a recursive CTE?\nA CTE that references its own result to process hierarchical or iterative data.",
        "example": "Use a CTE to calculate mastered counts before selecting module progress.",
        "interviewAnswer": "A common table expression names a query result for use within a SQL statement. A named query expression introduced by WITH and scoped to the containing statement.",
        "projectExperience": "Use a sandbox SQL example or a verified test-data task; avoid sharing proprietary schemas. Practice example to adapt: Use a CTE to calculate mastered counts before selecting module progress.",
        "turkishExplanation": "CTE, WITH ile tanımlanan ve sorgu içinde kullanılan isimli ara sonuçtur.",
        "practiceQuestions": [
            "What is a CTE?",
            "Why use a CTE?",
            "Is a CTE permanently stored?",
            "What is a recursive CTE?",
            "Does a CTE always improve performance?"
        ]
    },
    {
        "topicId": "M08-5",
        "concept": "Aggregate functions summarize multiple rows into grouped or overall results.",
        "keyPoints": [
            "COUNT",
            "SUM",
            "AVG",
            "MIN",
            "MAX",
            "GROUP BY",
            "HAVING"
        ],
        "explanation": "Aggregate functions summarize multiple rows into grouped or overall results.\n\nWhat does GROUP BY do?\nIt forms groups of rows for aggregation by specified expressions.\n\nHow do WHERE and HAVING differ?\nWHERE filters input rows; HAVING filters groups after grouping.\n\nHow does AVG treat NULL?\nIt ignores null inputs; when no non-null values exist, the result is generally null.",
        "example": "Group lesson records by module and count mastered topics.",
        "interviewAnswer": "Aggregate functions summarize multiple rows into grouped or overall results. COUNT(*) counts rows; COUNT(column) counts rows with non-null values in that column.",
        "projectExperience": "Use a sandbox SQL example or a verified test-data task; avoid sharing proprietary schemas. Practice example to adapt: Group lesson records by module and count mastered topics.",
        "turkishExplanation": "Aggregate fonksiyonlar, birden çok satırı özet sonuçlara dönüştürür.",
        "practiceQuestions": [
            "How do COUNT(*) and COUNT(column) differ?",
            "What does GROUP BY do?",
            "How do WHERE and HAVING differ?",
            "How does AVG treat NULL?",
            "How do you count distinct values?"
        ]
    },
    {
        "topicId": "M08-6",
        "concept": "Database testing verifies persisted data, integrity constraints and transaction behavior.",
        "keyPoints": [
            "Data integrity",
            "Constraints",
            "Transactions",
            "Isolation",
            "Data setup",
            "Cleanup"
        ],
        "explanation": "Database testing verifies persisted data, integrity constraints and transaction behavior.\n\nWhat does ACID stand for?\nAtomicity, consistency, isolation and durability.\n\nWhat is a rollback?\nReversing uncommitted changes in a transaction.\n\nShould every UI test query the database?\nNo. Use direct database checks when persistence or integrity is a specific risk; avoid unnecessary implementation coupling.",
        "example": "After saving a note through a test API, verify the corresponding database record.",
        "interviewAnswer": "Database testing verifies persisted data, integrity constraints and transaction behavior. A relationship constraint ensuring a foreign-key value refers to a permitted referenced key, subject to null rules.",
        "projectExperience": "Discuss your JDBC/SQL test-data experience, focusing on the checks or preparation you personally performed.",
        "turkishExplanation": "Veritabanı testi, kayıtların doğruluğunu, bütünlüğünü ve işlem davranışını doğrular.",
        "practiceQuestions": [
            "What is referential integrity?",
            "What does ACID stand for?",
            "What is a rollback?",
            "Should every UI test query the database?",
            "How do you keep test records isolated?"
        ]
    },
    {
        "topicId": "M09-1",
        "concept": "Git tracks source changes and supports distributed version control.",
        "keyPoints": [
            "Working tree",
            "Staging area",
            "Commit",
            "Branch",
            "Merge",
            "Remote"
        ],
        "explanation": "Git tracks source changes and supports distributed version control.\n\nHow do commit and push differ?\nCommit records a local snapshot; push transfers selected commits and references to a remote.\n\nWhat is a branch?\nA movable reference to a commit that supports an independent line of work.\n\nWhat is a merge conflict?\nAn overlapping or incompatible change that Git cannot resolve automatically.",
        "example": "Create a feature branch, commit a test change and integrate it after review.",
        "interviewAnswer": "Git tracks source changes and supports distributed version control. It stages selected content for the next commit.",
        "projectExperience": "Use Interview Hub commits as a concrete example of staging, commit and remote synchronization. Mention only commands you actually ran.",
        "turkishExplanation": "Git, kaynak kod değişikliklerini ve versiyon geçmişini yönetir.",
        "practiceQuestions": [
            "What does git add do?",
            "How do commit and push differ?",
            "What is a branch?",
            "What is a merge conflict?",
            "What is git revert used for?"
        ]
    },
    {
        "topicId": "M09-2",
        "concept": "GitHub Actions runs automated workflows in response to repository events or explicit triggers.",
        "keyPoints": [
            "Workflow",
            "Job",
            "Step",
            "Runner",
            "Artifact",
            "Secrets"
        ],
        "explanation": "GitHub Actions runs automated workflows in response to repository events or explicit triggers.\n\nHow do jobs and steps differ?\nJobs execute on runners; steps are ordered operations within a job.\n\nWhat is a matrix strategy?\nA way to generate job variants across combinations such as browsers or runtimes.\n\nWhat is an artifact?\nA file or collection preserved from a workflow run, such as a test report.",
        "example": "Run lint, build and Playwright tests on a pull request and preserve reports.",
        "interviewAnswer": "GitHub Actions runs automated workflows in response to repository events or explicit triggers. A configured automation containing jobs and triggers, commonly defined in YAML.",
        "projectExperience": "Explain the Interview Hub deployment workflow: build and artifact deployment. Verify the workflow ran successfully before describing it as a completed release.",
        "turkishExplanation": "GitHub Actions, repository olaylarıyla CI/CD iş akışlarını otomatik çalıştırır.",
        "practiceQuestions": [
            "What is a workflow?",
            "How do jobs and steps differ?",
            "What is a matrix strategy?",
            "What is an artifact?",
            "How should workflow secrets be handled?"
        ]
    },
    {
        "topicId": "M09-3",
        "concept": "Jenkins orchestrates automated build, test and deployment jobs through pipelines and agents.",
        "keyPoints": [
            "Controller",
            "Agent",
            "Jenkinsfile",
            "Stages",
            "Credentials",
            "Artifacts"
        ],
        "explanation": "Jenkins orchestrates automated build, test and deployment jobs through pipelines and agents.\n\nWhat is an agent?\nAn execution resource that runs allocated pipeline work.\n\nWhat is a stage?\nA logical grouping of pipeline activities such as build, test or deploy.\n\nHow do you run independent test groups concurrently?\nUse a parallel pipeline structure with sufficient isolated execution resources.",
        "example": "A pipeline installs dependencies, builds the app, runs tests and archives reports.",
        "interviewAnswer": "Jenkins orchestrates automated build, test and deployment jobs through pipelines and agents. A defined sequence of automated delivery tasks, often stored in a Jenkinsfile.",
        "projectExperience": "Describe your Jenkins and Grid practice or actual work separately. Explain how you would organize stages and preserve failure artifacts.",
        "turkishExplanation": "Jenkins, pipeline ve agent yapısıyla build, test ve dağıtım süreçlerini otomatikleştirir.",
        "practiceQuestions": [
            "What is a Jenkins pipeline?",
            "What is an agent?",
            "What is a stage?",
            "How do you run independent test groups concurrently?",
            "How do you diagnose failed CI tests?"
        ]
    },
    {
        "topicId": "M09-4",
        "concept": "Docker packages software and dependencies into images and runs them as containers.",
        "keyPoints": [
            "Image",
            "Container",
            "Dockerfile",
            "Volume",
            "Network",
            "Registry"
        ],
        "explanation": "Docker packages software and dependencies into images and runs them as containers.\n\nWhat is a Dockerfile?\nA set of instructions for building an image.\n\nWhy use volumes?\nThey can retain or share data outside a container's writable layer.\n\nHow do containers differ from virtual machines?\nContainers share the host or VM kernel rather than each running a separate guest kernel.",
        "example": "Run a test database in a container using disposable test data.",
        "interviewAnswer": "Docker packages software and dependencies into images and runs them as containers. An image is a packaged template; a container is a running or stopped instance based on an image.",
        "projectExperience": "Describe an actual local or CI practice example, and distinguish completed work from planned work. Practice example to adapt: Run a test database in a container using disposable test data.",
        "turkishExplanation": "Docker, uygulamayı bağımlılıklarıyla paketleyip container içinde çalıştırır.",
        "practiceQuestions": [
            "How do images and containers differ?",
            "What is a Dockerfile?",
            "Why use volumes?",
            "How do containers differ from virtual machines?",
            "How can Docker improve test reproducibility?"
        ]
    },
    {
        "topicId": "M09-5",
        "concept": "Kubernetes manages containerized workloads and their desired state across a cluster.",
        "keyPoints": [
            "Pod",
            "Deployment",
            "Service",
            "Replica",
            "ConfigMap",
            "Readiness"
        ],
        "explanation": "Kubernetes manages containerized workloads and their desired state across a cluster.\n\nWhat is a Deployment?\nA controller-managed resource for declaring and updating replicated workloads.\n\nWhat is a Service?\nAn abstraction providing a stable network access point to a set of endpoints.\n\nHow do readiness and liveness probes differ?\nReadiness controls whether a workload should receive traffic; liveness can trigger restart of an unhealthy container.",
        "example": "Deploy a fictional API with multiple replicas and expose it through a service in a test cluster.",
        "interviewAnswer": "Kubernetes manages containerized workloads and their desired state across a cluster. The smallest deployable Kubernetes unit, containing one or more cooperating containers.",
        "projectExperience": "Describe an actual local or CI practice example, and distinguish completed work from planned work. Practice example to adapt: Deploy a fictional API with multiple replicas and expose it through a service in a test cluster.",
        "turkishExplanation": "Kubernetes, container iş yüklerini küme üzerinde yönetir ve istenen durumu korur.",
        "practiceQuestions": [
            "What is a Pod?",
            "What is a Deployment?",
            "What is a Service?",
            "How do readiness and liveness probes differ?",
            "What is the difference between Docker and Kubernetes?"
        ]
    },
    {
        "topicId": "M10-1",
        "concept": "A strong introduction connects relevant experience, technical strengths and the role you seek.",
        "keyPoints": [
            "Present",
            "Past",
            "Skills",
            "Evidence",
            "Future",
            "Concise delivery"
        ],
        "explanation": "A strong introduction connects relevant experience, technical strengths and the role you seek.\n\nHow do you describe your strongest technical skills?\nName skills you can demonstrate, connect them to a real project and describe your contribution.\n\nHow do you explain a career transition?\nState the actual motivation positively and explain relevant transferable skills and recent learning.\n\nHow do you keep an introduction concise?\nFocus on two or three role-relevant points and avoid unrelated personal history.",
        "example": "Describe your automation background and connect it to the needs of a QA role.",
        "interviewAnswer": "A strong introduction connects relevant experience, technical strengths and the role you seek. Start with your current professional focus, mention relevant experience and finish with why the role fits.",
        "projectExperience": "Suggested opening to adapt: My background is in QA automation with Selenium and Java, including work on a trading application. I have used API and SQL operations to support testing and am expanding my TypeScript and Playwright skills.",
        "turkishExplanation": "Kendini tanıtma cevabı, deneyim, güçlü yönler ve hedef pozisyonu birleştirir.",
        "practiceQuestions": [
            "How should you structure Tell me about yourself?",
            "How do you describe your strongest technical skills?",
            "How do you explain a career transition?",
            "How do you keep an introduction concise?",
            "Why should we hire you?",
            "How do you answer What are you learning now?"
        ]
    },
    {
        "topicId": "M10-2",
        "concept": "STAR structures behavioral examples as Situation, Task, Action and Result.",
        "keyPoints": [
            "Situation",
            "Task",
            "Action",
            "Result",
            "Ownership",
            "Reflection"
        ],
        "explanation": "STAR structures behavioral examples as Situation, Task, Action and Result.\n\nWhat belongs in the Situation?\nOnly enough background to explain the problem and relevant constraints.\n\nHow do you distinguish Task and Action?\nTask is your responsibility; Action describes the specific steps you took.\n\nWhat if you do not know the exact numeric result?\nDescribe the observed qualitative outcome and avoid inventing metrics.",
        "example": "Explain a test reliability issue using context, your responsibility, your steps and an observed outcome.",
        "interviewAnswer": "STAR structures behavioral examples as Situation, Task, Action and Result. A structure for telling a concrete example through Situation, Task, Action and Result.",
        "projectExperience": "Prepare a real example of a Selenium browser issue or framework improvement. Fill in Situation, Task, Action and a result you can substantiate.",
        "turkishExplanation": "STAR, davranışsal cevapları durum, görev, eylem ve sonuç olarak düzenler.",
        "practiceQuestions": [
            "What is STAR?",
            "What belongs in the Situation?",
            "How do you distinguish Task and Action?",
            "What if you do not know the exact numeric result?",
            "How do you demonstrate ownership in a team example?",
            "How can you finish a STAR answer with reflection?"
        ]
    },
    {
        "topicId": "M10-3",
        "concept": "Challenge questions assess problem solving, prioritization and learning from difficult situations.",
        "keyPoints": [
            "Problem definition",
            "Evidence",
            "Alternatives",
            "Tradeoffs",
            "Communication",
            "Learning"
        ],
        "explanation": "Challenge questions assess problem solving, prioritization and learning from difficult situations.\n\nHow do you handle a flaky automation test?\nReproduce under controlled conditions, inspect synchronization and data dependencies, then validate the fix repeatedly.\n\nTell me about a mistake you made.\nDescribe a genuine mistake, how you corrected it and what changed in your process.\n\nHow do you handle a tight deadline?\nAgree on priorities, reduce lower-value scope transparently and communicate remaining risk.",
        "example": "Explain how you investigated a flaky test and reduced uncertainty through evidence.",
        "interviewAnswer": "Challenge questions assess problem solving, prioritization and learning from difficult situations. Choose a real example, explain the investigation and tradeoffs, and report the verified outcome.",
        "projectExperience": "Consider your reported Safari compatibility work. Reconstruct the actual issue, diagnostic steps, fix and observed result before using it.",
        "turkishExplanation": "Zorluk soruları, problem çözme, karar verme ve öğrenme yeteneğini değerlendirir.",
        "practiceQuestions": [
            "Tell me about a difficult technical problem.",
            "How do you handle a flaky automation test?",
            "Tell me about a mistake you made.",
            "How do you handle a tight deadline?",
            "How do you learn an unfamiliar tool?",
            "Tell me about a time a solution did not work."
        ]
    },
    {
        "topicId": "M10-4",
        "concept": "Constructive conflict resolution focuses on shared goals, evidence and respectful communication.",
        "keyPoints": [
            "Active listening",
            "Facts",
            "Impact",
            "Alternatives",
            "Agreement",
            "Follow-up"
        ],
        "explanation": "Constructive conflict resolution focuses on shared goals, evidence and respectful communication.\n\nHow do you handle disagreement over test scope?\nDiscuss quality risks, available time and alternatives, then document the agreed coverage.\n\nHow do you respond to critical feedback?\nListen, clarify specifics and turn useful feedback into concrete improvements.\n\nWhat if requirements conflict between stakeholders?\nDocument the conflict and request an agreed decision from the accountable product representative.",
        "example": "Discuss a defect priority disagreement using reproducible evidence and customer impact.",
        "interviewAnswer": "Constructive conflict resolution focuses on shared goals, evidence and respectful communication. Review the acceptance criteria together, share evidence and clarify expected behavior with the relevant stakeholders.",
        "projectExperience": "Choose a real disagreement from work or a team project. Describe the actual discussion and outcome rather than inventing a conflict.",
        "turkishExplanation": "Çatışma çözümü, ortak hedefler, somut kanıtlar ve saygılı iletişimle ilerler.",
        "practiceQuestions": [
            "What if a developer says your defect is not a bug?",
            "How do you handle disagreement over test scope?",
            "How do you respond to critical feedback?",
            "What if requirements conflict between stakeholders?",
            "How do you escalate a serious unresolved issue?",
            "How do you communicate a disagreement without damaging teamwork?"
        ]
    },
    {
        "topicId": "M10-5",
        "concept": "Project-experience answers describe actual work, technical choices, ownership and evidence.",
        "keyPoints": [
            "Context",
            "Architecture",
            "Responsibilities",
            "Technical decisions",
            "Results",
            "Lessons"
        ],
        "explanation": "Project-experience answers describe actual work, technical choices, ownership and evidence.\n\nHow did you use APIs in UI automation?\nDescribe a real authorized test setup or validation task using APIs to reduce repetitive UI steps.\n\nHow did you use SQL in testing?\nExplain how you prepared or verified test data in a controlled environment with a specific example.\n\nHow did you support cross-browser execution?\nDescribe actual browser coverage, configuration and how you investigated differences.",
        "example": "Explain a Selenium Java framework, including data setup, browser interaction and parallel execution.",
        "interviewAnswer": "Project-experience answers describe actual work, technical choices, ownership and evidence. Explain the actual stack, test organization, reusable components, data setup and execution approach; distinguish your contribution.",
        "projectExperience": "Discuss Selenium WebDriver with Java, API-based test setup, JDBC/SQL and Selenium Grid as relevant parts of your reported work. Add only verified contributions and results.",
        "turkishExplanation": "Proje deneyimi cevabı, gerçek sorumlulukları, teknik kararları ve sonuçları açıklar.",
        "practiceQuestions": [
            "Describe your automation framework.",
            "How did you use APIs in UI automation?",
            "How did you use SQL in testing?",
            "How did you support cross-browser execution?",
            "What improvement would you make to your previous framework?",
            "How would you explain your current Interview Hub project?"
        ]
    }
];
