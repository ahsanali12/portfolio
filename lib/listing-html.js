import { escapeHtml as e } from "./legacy-content";

const WRAP = "relative z-10 py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto";

// "Your situation -> where to go" table. The last cell of each row is [href, label].
function guide(title, intro, head, rows) {
  const body = rows
    .map((r) => {
      const [href, label] = r[r.length - 1];
      const cells = r.slice(1, -1).map((c) => `<td class="p-5 align-top text-on-surface-variant">${e(c)}</td>`).join("");
      return `<tr class="border-b border-white/5 last:border-0"><th scope="row" class="p-5 align-top font-bold text-on-surface">${e(r[0])}</th>${cells}<td class="p-5 align-top"><a href="${href}" class="text-primary font-bold hover:underline">${e(label)}</a></td></tr>`;
    })
    .join("");
  return `<section class="${WRAP}"><h2 class="font-headline-lg text-headline-md md:text-headline-lg text-on-surface mb-4">${e(title)}</h2><p class="font-body-lg text-on-surface-variant max-w-3xl mb-10">${e(intro)}</p><div class="glass-card rounded-2xl overflow-x-auto"><table class="w-full min-w-[640px] text-left border-collapse font-body-md text-body-md"><thead><tr class="border-b border-white/10">${head.map((h) => `<th scope="col" class="p-5 text-on-surface">${e(h)}</th>`).join("")}</tr></thead><tbody>${body}</tbody></table></div></section>`;
}

export const servicesGuide = () =>
  guide(
    "Which service do you need?",
    "Start from the problem, not the service name. If more than one fits, the free call will settle it.",
    ["Your situation", "What you get", "Start here"],
    [
      ["Nobody owns the technical decisions", "Strategy, architecture, hiring and delivery, part-time", ["/services/fractional-cto", "Fractional CTO"]],
      ["Old Laravel or PHP app is slow or unsupported", "Staged upgrades while the business keeps running", ["/services/legacy-modernization", "Legacy modernization"]],
      ["App built with AI tools breaks with real users", "Security, speed and releases fixed in the right order", ["/services/ai-app-rescue", "AI-built app rescue"]],
      ["You want AI inside your product", "RAG, agents or automation with guardrails", ["/services/ai-integration", "AI integration"]],
      ["Growth is slowing the platform down", "Architecture that keeps up with customers and data", ["/services/saas-architecture", "SaaS architecture"]],
      ["A pilot, raise or enterprise deal is coming", "A fixed-price review with risks ranked", ["/services/pre-pilot-technical-review", "Pre-pilot review"]],
      ["You have an idea but no technical partner", "Scope, build and first hires for your MVP", ["/services/technical-founder-partner", "Technical partner"]],
    ],
  );

export const caseStudyGuide = () =>
  guide(
    "Which case study matches your problem?",
    "Each one covers the starting problem, the decisions made and the result.",
    ["If your problem is", "What was done", "Result", "Read"],
    [
      ["An old platform that crashes under traffic", "Staged upgrades, faster queries and background jobs", "About 60% faster and about $6,000 a month saved", ["/case-studies/platform-modernization", "Modernization"]],
      ["Support that can't keep up with tickets", "RAG assistant with live data checks and guardrails", "About 85% of tier-1 queries handled", ["/case-studies/gen-ai", "AI support"]],
      ["Many customers sharing one platform", "Multi-vendor architecture and AI workflows", "Live with thousands of users", ["/case-studies/saas-scaling", "Multi-vendor SaaS"]],
    ],
  );

export function contactSteps() {
  const steps = [
    ["1. Book a time", "Pick a slot that suits you. Add one or two lines about the product and what's worrying you."],
    ["2. Talk for 30 minutes", "We go through the problem, what it's costing you and what has been tried. No preparation or code access needed."],
    ["3. Get a clear next step", "I tell you what I'd fix first. If I'm the right person, you get a scope and a fixed quote. If I'm not, I'll say so."],
  ]
    .map(([t, d]) => `<li class="glass-card rounded-2xl p-8"><h3 class="font-headline-md text-xl text-on-surface mb-3">${e(t)}</h3><p class="font-body-md text-on-surface-variant">${e(d)}</p></li>`)
    .join("");
  return `<section class="${WRAP}"><h2 class="font-headline-lg text-headline-md md:text-headline-lg text-on-surface mb-4">What happens when you book a call?</h2><p class="font-body-lg text-on-surface-variant max-w-3xl mb-10">You speak directly with me, the person who would lead the work.</p><ol class="grid grid-cols-1 md:grid-cols-3 gap-gutter">${steps}</ol></section>`;
}
