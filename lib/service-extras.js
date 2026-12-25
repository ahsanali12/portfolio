// Additions to the service pages in lib/service-pages.js.

// Service name shown inside the h1, for pages whose headline doesn't name the service.
export const serviceNames = {
  "ai-integration": "AI Integration & RAG Development",
  "legacy-modernization": "Laravel & Legacy PHP Modernization",
  "laravel-upgrade": "Laravel Upgrade Service",
  "ai-app-rescue": "AI-Built App Rescue",
  "technical-founder-partner": "Technical Co-founder Alternative",
  "pre-pilot-technical-review": "Pre-Pilot Technical Review",
  "vibe-coded-app-security-review": "Vibe-Coded App Security Review",
  "ai-readiness-review": "AI Readiness Review",
  "ai-agents-workflow-automation": "AI Agents & Workflow Automation",
  "ai-legacy-integration": "AI for Legacy Systems",
  "ai-infrastructure": "AI Infrastructure & LLMOps",
  "technical-due-diligence": "Technical Due Diligence",
};

const table = (eyebrow, title, intro, head, rows) => [{ eyebrow, title, intro, head, rows }];

// Proof behind the fractional CTO offer. Used on /about and /services/fractional-cto.
// Every line is confirmed. The titles are stated openly: CTO was never a formal title.
export const ctoEvidence = {
  eyebrow: "Proof",
  title: "What CTO-level work have I done?",
  intro: "As Technical Manager and Technical Lead, I held CTO-level responsibility: I owned the technical decisions, the team and the results.",
  head: ["CTO responsibility", "What I've done"],
  rows: [
    ["Technical direction", "Took a revenue-earning platform with about 1M users through staged upgrades of its framework, PHP and MySQL, without stopping sales."],
    ["Building and leading teams", "Led three teams of about 10 to 12 people, covering backend, frontend, mobile, QA and design."],
    ["Budget and infrastructure", "Cut server costs by about $6,000 a month, roughly $72,000 a year."],
    ["Reliability", "Ended the downtime that traffic spikes used to cause."],
    ["Delivery process", "Put code review, a clear Git workflow and CI/CD in place where there was no release process."],
    ["Working with the business", "Reported to a CEO, turned business goals into technical plans, and shipped cart recovery, discounts and loyalty features that brought in more revenue."],
    ["AI strategy and delivery", "Designed and shipped a support assistant that handles about 85% of tier-1 queries with about 92% customer satisfaction."],
  ],
};

// One comparison table per page, to help a buyer decide.
export const serviceTables = {
  "fractional-cto": [ctoEvidence, ...table(
    "Which one do you need?",
    "Fractional CTO, full-time CTO, agency or senior developer?",
    "These four get mixed up often. The difference is who owns the technical decisions, and for how long.",
    ["Option", "Fits when", "Watch out for"],
    [
      ["Fractional CTO", "You need senior decisions, hiring and delivery ownership for part of the week", "Agree the days, the scope and who has the final say"],
      ["Full-time CTO", "Technology is the core of the business and there's a full week of leadership work", "A long search, a salary and usually equity"],
      ["Agency", "The scope is clear and you need hands to build it", "Someone on your side still has to judge the work"],
      ["Senior developer", "Direction is clear and you need more building capacity", "Strategy, hiring and budget aren't their job"],
    ],
  )],
  "ai-integration": table(
    "Which approach?",
    "RAG, workflow automation or an AI agent?",
    "Most AI requests fit one of these. Choosing the simplest one that solves the problem keeps cost and risk down.",
    ["Approach", "Good for", "Main risk to manage"],
    [
      ["RAG assistant", "Answering questions from your own documents and data", "Weak source content gives weak answers"],
      ["Workflow automation", "Repeated steps with clear rules, such as routing or data entry", "Exceptions need a clear path to a person"],
      ["AI agent", "Tasks that need several steps and decisions across systems", "Limit what it can do and approve risky actions"],
      ["No AI yet", "The process changes weekly or the data isn't reliable", "Fix the process first, or AI will repeat the mess"],
    ],
  ),
  "saas-architecture": table(
    "Compare options",
    "How should a SaaS product separate customer data?",
    "This choice affects cost, security reviews and how hard it is to grow. It's much cheaper to decide early than to change later.",
    ["Model", "Fits when", "Trade-off"],
    [
      ["Shared tables with a tenant ID", "Many small customers and similar needs", "Cheapest to run, but every query must filter by tenant"],
      ["Separate schema per tenant", "Fewer, larger customers who want clearer separation", "Database changes must run once per tenant"],
      ["Separate database per tenant", "Strict contracts, data location rules or very large customers", "Strongest separation, highest running cost"],
      ["Mixed", "Mostly small customers plus a few large ones", "Flexible, but more to operate and test"],
    ],
  ),
  "legacy-modernization": table(
    "Upgrade or rewrite?",
    "Should you upgrade a legacy app or rewrite it?",
    "Usually upgrade. These are the signs I look for before recommending anything else.",
    ["Option", "Fits when", "Watch out for"],
    [
      ["Upgrade in stages", "The app earns money and its core design still fits the business", "Needs tests and a safe release process first"],
      ["Replace one part at a time", "One area blocks everything else", "Old and new must work together for a while"],
      ["Full rewrite", "The core design can't support where the business is going", "You pay twice until the new system catches up"],
      ["Leave it alone", "It's internal, low risk and rarely changes", "Unsupported software still needs a plan"],
    ],
  ),
  "ai-app-rescue": table(
    "Fix or rebuild?",
    "Should you fix or rebuild an AI-built app?",
    "Most AI-built apps can be fixed. This is how I usually decide.",
    ["What you see", "Usually means", "First step"],
    [
      ["Users can see each other's data", "Missing access checks or open database rules", "Close it now, before any other work"],
      ["Slow with real data", "Missing indexes or loading too much at once", "Fix the slowest pages first"],
      ["Every change breaks something", "No tests and no safe release process", "Add tests for login and payments, then a release pipeline"],
      ["The data model doesn't fit the product", "One part may need rebuilding", "Rebuild that part and keep the rest running"],
    ],
  ),
  "technical-founder-partner": table(
    "Compare options",
    "Who can build your MVP if you're not technical?",
    "The right choice depends on how proven the idea is and how much you want to give away.",
    ["Option", "You give", "Fits when"],
    [
      ["Technical co-founder", "Equity and a long-term commitment", "The business is proven and you've found the right person"],
      ["Technical partner", "A fee, with no equity on day one", "You want to build and test the idea first"],
      ["Agency", "A project fee", "The scope is fixed and well described"],
      ["Freelancers", "Hourly or per-task pay", "Small, clear tasks, with someone checking the work"],
    ],
  ),
  "pre-pilot-technical-review": table(
    "What gets checked",
    "What can go wrong in a first pilot?",
    "A pilot is often the first time a product meets real load, real data and a customer's security team.",
    ["Area", "What I check", "Why it matters in a pilot"],
    [
      ["Security", "Logins, permissions, secrets and data exposure", "One customer must never see another's data"],
      ["Data", "Backups, a tested restore and clean imports", "Pilot data is often the customer's real data"],
      ["Scale", "Slow pages and heavy jobs at the expected load", "Slowness is the first thing users notice"],
      ["Releases", "Testing, deployment and rollback", "You'll ship fixes during the pilot"],
      ["Monitoring", "Error alerts and uptime checks", "You should know about a problem before the customer calls"],
    ],
  ),
  "vibe-coded-app-security-review": table(
    "Scanner or review?",
    "Is an automated security scan enough?",
    "A scan is a good start and often free. It can't tell whether your rules match what users should be allowed to do.",
    ["Check", "Automated scan", "Manual review"],
    [
      ["Leaked keys and secrets", "Usually finds them", "Confirms which ones are live and need replacing"],
      ["Known package vulnerabilities", "Finds them", "Sorts out which ones affect you"],
      ["Database access rules", "Can flag missing rules", "Tests whether the rules are correct for each role"],
      ["One user reaching another's data", "Often misses it", "Tested with real accounts and roles"],
      ["Answers for a customer's security form", "Not covered", "Findings written so you can answer honestly"],
    ],
  ),
  "ai-readiness-review": table(
    "Ready or not?",
    "How do you know if you're ready for AI?",
    "You don't need perfect data or a large team. You do need a clear problem and a way to tell whether the result is good.",
    ["Area", "Ready", "Not ready yet"],
    [
      ["Use case", "One repeated task with a known cost", "\"We should use AI somewhere\""],
      ["Data", "The answers exist in systems or documents you control", "Knowledge lives only in people's heads"],
      ["Security", "You know which data must not leave your systems", "No one has decided what a model may see"],
      ["Measurement", "You can say what a correct result looks like", "Success would be judged by feel"],
      ["Ownership", "Someone will look after it after launch", "It would be left alone once live"],
    ],
  ),
  "ai-agents-workflow-automation": table(
    "Agent or automation?",
    "Do you need an AI agent or a simple automation?",
    "If clear rules can do the job, use rules. They're cheaper, faster and easier to test.",
    ["Task", "Better fit", "Human approval"],
    [
      ["Moving data between systems", "Simple automation", "Only when something fails"],
      ["Sorting or summarizing messages", "Automation with one AI step", "Check samples regularly"],
      ["Drafting replies to customers", "AI step grounded in your documents", "Before sending, until quality is proven"],
      ["Multi-step work across systems", "AI agent with limited tools", "For anything that's hard to undo"],
      ["Payments, refunds or deleting data", "Rules, with AI only preparing the request", "Always"],
    ],
  ),
  "ai-legacy-integration": table(
    "Ways to connect",
    "How can AI connect to an old system?",
    "The safest route depends on how much you can change in the old system.",
    ["Route", "Fits when", "Trade-off"],
    [
      ["New API layer", "You can add code beside the old system", "Cleanest option, takes some work first"],
      ["Read-only copy of the data", "AI only needs to search or summarize", "Low risk, but data can be slightly behind"],
      ["Scheduled exports", "The system can't be changed much", "Simple, but not live"],
      ["Direct database access", "Rarely the right choice", "Skips the rules built into the application"],
    ],
  ),
  "ai-infrastructure": table(
    "Common problems",
    "What goes wrong with AI features after launch?",
    "These are the usual problems, and where I'd look first.",
    ["Problem", "Likely cause", "First fix"],
    [
      ["Costs keep rising", "Large prompts, repeated calls or an oversized model", "Measure cost per request, then cache and route"],
      ["Answers get worse", "Changed prompts, models or source content", "A fixed set of test questions, run on every change"],
      ["Slow responses", "Too many steps in one request", "Trace each step and move slow work to the background"],
      ["Outages at the provider", "One model with no fallback", "Timeouts, retries and a second option"],
      ["Private data in logs", "Prompts stored in full", "Mask personal data before it's sent or logged"],
    ],
  ),
  "technical-due-diligence": table(
    "What the report covers",
    "What does a technical due diligence report contain?",
    "Each area ends with a plain rating, the evidence behind it and what it would take to fix.",
    ["Area", "Question it answers", "What I look at"],
    [
      ["Architecture", "Will it support the growth plan?", "System design, data model and dependencies"],
      ["Code", "Can a team build on this?", "Structure, tests and outdated packages"],
      ["Security", "Is customer data protected?", "Access control, secrets and data handling"],
      ["Operations", "Can the team ship and recover safely?", "Releases, monitoring and backups"],
      ["Team", "Does it depend on one person?", "Who knows what, documentation and process"],
      ["Costs", "What will it cost to run and fix?", "Hosting bills and the work needed first"],
    ],
  ),
};
