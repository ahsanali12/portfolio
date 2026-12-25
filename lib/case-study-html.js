// Longer case study sections (summary table, story, questions). Facts only: every number
// and claim here is already confirmed in the project notes. No client names.
import { escapeHtml as e, faqSection } from "./legacy-content";
import { caseStudies } from "./case-study-data";

const story = {
  "platform-modernization": {
    summary: [
      ["Client", "An Australian consumer electronics retailer: online store, in-house CRM and marketing tools"],
      ["My role", "Technical Manager with CTO-level responsibility: owned engineering end to end and led a team of 10+ (backend, frontend, mobile, QA and design)"],
      ["Time", "About 18 months"],
      ["Problem", "Old PHP framework, slow pages, crashes during traffic spikes and rising server bills"],
      ["Work", "Staged upgrades, query and database fixes, background jobs, CI/CD and new sales features"],
      ["Result", "About 60% faster load times, about $6,000 a month saved on servers, stable for about 1M users"],
    ],
    sections: [
      ["Why upgrade in stages instead of rewriting?", [
        "The store was earning money every day, so stopping to rebuild it wasn't an option. A rewrite would have meant building features the business already had, while the old system still needed fixing.",
        "Upgrading the framework, PHP and MySQL as separate steps kept each risk small. If something broke, we knew which change had caused it and could roll it back. The trade-off is patience: for a while you run a system that is only partly modern.",
      ]],
      ["What order did the work happen in?", [
        "The order mattered more than any single fix. We made change safe first, and only then changed the big things.",
      ], [
        "Set up a Git workflow, code review and a CI/CD pipeline, so releases stopped being risky events.",
        "Upgraded the framework, PHP and MySQL one at a time, and cleaned up the code along the way.",
        "Found the slowest queries, optimized them and normalized the database.",
        "Moved heavy processes out of page requests and into background jobs, so traffic spikes stopped taking the server down.",
        "Added features that bring in sales: abandoned-cart recovery, discounts and loyalty points.",
        "Hardened security and fixed SEO problems across the site and the CRM.",
      ]],
      ["What changed for the business?", [
        "Pages loaded about 60% faster and the server bill dropped by about $6,000 a month, roughly $72,000 a year. The site stayed up during traffic spikes that used to bring it down.",
        "Complaints and drop-offs fell, and the new cart, discount and loyalty features brought in more revenue and repeat customers. The team also ended up with a codebase that's easier to change, which is what keeps the other gains from fading.",
      ]],
      ["What would I tell a team in the same position?", [
        "Don't start with the framework version. Start with the release process, because every later step depends on being able to ship and undo changes safely. Then look at the slowest queries. A small number usually cause most of the pain, and fixing them buys goodwill for the longer work.",
      ]],
    ],
    links: [["/blog/upgrade-legacy-php-without-downtime", "Read the step-by-step playbook"], ["/services/laravel-upgrade", "Laravel upgrade service"], ["/services/legacy-modernization", "Legacy PHP modernization"]],
  },
  "gen-ai": {
    summary: [
      ["Client", "A FinTech startup whose support team couldn't keep up with ticket growth"],
      ["My role", "Owned the solution from design to production"],
      ["Problem", "Repeated tier-1 questions about policies, transactions and accounts, where a wrong answer is a compliance risk"],
      ["Work", "RAG assistant with hybrid search, live transaction checks, personal data masking and guardrails"],
      ["Built with", "GPT-4o, LangChain and a vector database"],
      ["Result", "About 85% of tier-1 queries handled, about 92% customer satisfaction, 14,000+ tickets a week, 65% lower support operating costs"],
    ],
    sections: [
      ["Why wasn't a plain chatbot enough?", [
        "A plain language model answers from its training, so it can sound sure and still be wrong. In financial services, a wrong answer about a fee or a transfer damages trust and can break the rules.",
        "Retrieval-augmented generation (RAG) changes that. The system first finds the relevant facts in the company's own sources, then writes an answer from them. When a policy changes, you update the document instead of retraining a model.",
      ]],
      ["How does the assistant answer a question?", [
        "Every question goes through the same four steps.",
      ], [
        "Protect: personal data is masked before anything reaches the model.",
        "Find: keyword and semantic search run together over the policy documents. Keyword search catches exact terms such as fee names. Semantic search catches questions asked in a customer's own words.",
        "Check: for account and transaction questions, the agent calls internal systems for the real status instead of guessing from documents.",
        "Answer: the model writes a reply from that context, and guardrails keep it inside approved topics.",
      ]],
      ["What made the biggest difference?", [
        "Two things. First, combining keyword and semantic search, because support questions are full of exact terms that semantic search alone can miss. Second, live data. \"Where is my transfer?\" can't be answered from a PDF.",
        "Safety was also part of the design from the first day. Adding masking and guardrails later would have meant changing how every request flows through the system.",
      ]],
      ["How was success measured?", [
        "By the share of tier-1 queries the assistant handled, customer satisfaction and support operating costs. Counting replies would have been easier, but a bot can reply to everything and help no one.",
      ]],
      ["When is this approach a good fit?", [
        "It works well when questions repeat, the answers live in documents or systems you control, and wrong answers are costly. It's a weaker fit when most tickets need human judgment, or when the knowledge base doesn't exist yet. In that case, write the knowledge base first.",
      ]],
    ],
    links: [["/blog/rag-support-assistant-case-study", "Read how the RAG system was built"], ["/services/ai-integration", "AI integration & RAG development"], ["/services/ai-infrastructure", "AI infrastructure & LLMOps"]],
  },
  "saas-scaling": {
    summary: [
      ["Client", "A US multi-vendor SaaS platform with thousands of users"],
      ["My role", "Leading the platform: scaling, AI workflows, client coordination and delivery"],
      ["Status", "Live and ongoing"],
      ["Problem", "Many vendors share one platform, and too many steps were done by hand"],
      ["Work", "Multi-vendor architecture, an AI workflow system, and query and process optimization"],
      ["Result so far", "AI workflows running in production inside the core product"],
    ],
    sections: [
      ["What does multi-vendor mean here?", [
        "Each vendor uses the platform to serve its own clients. So there are two levels to keep apart: vendors from each other, and each vendor's clients from everyone else.",
        "That shapes almost every decision. A normal web app asks whether this user is logged in. A multi-vendor platform also has to ask which vendor they belong to, which clients they may see and what they're allowed to change.",
      ]],
      ["What does a platform like this have to get right?", [
        "These are the points I check whenever a feature touches more than one vendor.",
      ], [
        "Data separation: every query is limited to the right vendor, and that rule lives in one place, not in each developer's memory.",
        "Permissions: roles are defined per vendor, so one vendor's admin has no power over another.",
        "Fair performance: one vendor's heavy job shouldn't slow the platform down for the rest.",
        "Safe releases: a change reaches every vendor at once, so it ships in small steps that can be undone.",
      ]],
      ["Where does AI fit in?", [
        "Not in a chat window. The AI works inside the product, as workflows that take over repeated steps for vendors and their clients.",
        "I prefer this to a separate assistant when the task is well understood. People don't have to learn a new tool, and the result appears where the work already happens. It also makes the AI easier to check, because each workflow has one clear job.",
      ]],
      ["How does work move from request to release?", [
        "I turn client requirements into a clear scope, agree what done means, then ship in small steps. This is a live platform with real vendors, so a large release that lands all at once is the riskiest way to change it.",
        "Optimization follows the same idea. As vendors and users are added, I look for the queries and processes that slow down first and fix those, rather than rebuilding parts that still work.",
      ]],
      ["What can other SaaS teams take from this?", [
        "Decide how customer data is separated before you grow, because it touches everything and is hard to change later. Add AI to one repeated task that already costs people time. And keep releases small enough that undoing one is boring.",
      ]],
    ],
    links: [["/services/saas-architecture", "SaaS architecture & scaling"], ["/services/ai-agents-workflow-automation", "AI agents & workflow automation"], ["/services/fractional-cto", "Fractional CTO"]],
  },
};

// saas-scaling and gen-ai differ in whether their wrapper already adds side padding.
const shell = (slug) => (slug === "saas-scaling" ? "" : "px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto");

export function caseStudySummary(slug) {
  const rows = story[slug].summary
    .map(([k, v]) => `<tr class="border-b border-white/5 last:border-0"><th scope="row" class="p-5 align-top font-bold text-on-surface whitespace-nowrap">${e(k)}</th><td class="p-5 font-body-md text-on-surface-variant">${e(v)}</td></tr>`)
    .join("");
  return `<section class="relative z-10 py-16 ${shell(slug)}"><h2 class="font-headline-lg text-headline-md md:text-headline-lg text-on-surface mb-8">At a glance</h2><div class="glass-card rounded-2xl overflow-x-auto"><table class="w-full text-left border-collapse"><tbody>${rows}</tbody></table></div></section>`;
}

export function caseStudyDetails(slug) {
  const s = story[slug];
  const blocks = s.sections
    .map(([title, paras, steps]) => `<div><h2 class="font-headline-md text-2xl md:text-3xl text-on-surface mb-5">${e(title)}</h2>${paras.map((t) => `<p class="font-body-lg text-body-lg text-on-surface-variant mb-5 leading-relaxed">${e(t)}</p>`).join("")}${steps ? `<ol class="space-y-3 pl-6 list-decimal marker:text-primary">${steps.map((t) => `<li class="font-body-lg text-body-lg text-on-surface-variant pl-1">${e(t)}</li>`).join("")}</ol>` : ""}</div>`)
    .join("");
  const links = s.links
    .map(([href, label]) => `<li><a href="${href}" class="inline-flex items-center gap-2 text-primary font-bold"><span class="material-symbols-outlined text-[20px]">arrow_forward</span>${e(label)}</a></li>`)
    .join("");
  return `<section class="relative z-10 py-section-gap ${shell(slug)}"><div class="max-w-3xl mx-auto space-y-14">${blocks}<ul class="glass-card rounded-2xl p-6 md:p-8 space-y-3">${links}</ul></div></section>${faqSection(caseStudies[slug].faq, "Questions About This Project")}`;
}
