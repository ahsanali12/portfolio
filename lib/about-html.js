import { escapeHtml as e } from "./legacy-content";
import { ctoEvidence } from "./service-extras";
import { servicePages } from "./service-pages";

// Leadership roles only. Employers are described, never named, on the public site.
// Titles are the real ones: never write CTO as a past title.
// Last item: the services this experience backs up.
const roles = [
  ["Australian electronics retailer", "Technical Manager, CTO-level responsibility", "Owned engineering end to end for the online store, CRM and marketing tools, serving about 1M users. Led a cross-functional team of 10+ through an 18-month modernization that made the platform about 60% faster and cut server costs by about $6,000 a month.", ["fractional-cto", "legacy-modernization", "laravel-upgrade"]],
  ["US multi-vendor SaaS platform", "Platform lead, current", "Leading a live platform with thousands of users, where every vendor serves its own clients: scaling, AI workflows, client coordination and delivery from requirements to release.", ["saas-architecture", "ai-agents-workflow-automation"]],
  ["FinTech startup", "AI solution, from design to production", "Designed and shipped a support assistant grounded in company policies and live transaction data. It handles about 85% of tier-1 queries with about 92% customer satisfaction, and cut support operating costs by 65%.", ["ai-integration", "ai-infrastructure", "ai-readiness-review"]],
  ["UAE trading platform", "Architect and lead engineer", "Designed and built the platform and its core trading engine from scratch, guided the team, and automated business processes with n8n and Python.", ["technical-founder-partner", "ai-agents-workflow-automation"]],
  ["Software product studio", "Technical Lead, reporting to the CEO", "Owned engineering from the first client call to production. Led a team of about 10 across backend, frontend, mobile and QA, and delivered 10+ client products.", ["fractional-cto", "technical-founder-partner"]],
  ["Digital agency", "Team Lead, running the development department", "Led about 12 engineers, ran delivery for client projects and was responsible for AWS and client hosting.", ["fractional-cto"]],
];

export function careerSection() {
  const wrap = "relative z-10 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-section-gap";
  const h2 = "font-headline-md text-headline-md text-on-surface mb-4";
  const cards = roles
    .map(([where, role, text, services]) => `<li class="glass-card rounded-2xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-gutter"><div class="md:col-span-4"><h3 class="font-headline-md text-xl text-on-surface mb-2">${e(where)}</h3><p class="font-label-md text-label-md text-secondary">${e(role)}</p></div><div class="md:col-span-8"><p class="font-body-md text-on-surface-variant mb-4">${e(text)}</p><p class="flex flex-wrap gap-x-5 gap-y-2 text-sm"><span class="text-on-surface font-bold">Services built on this:</span>${services.map((slug) => `<a href="/services/${slug}" class="text-primary hover:underline">${e(servicePages[slug].navTitle)}</a>`).join("")}</p></div></li>`)
    .join("");
  const rows = ctoEvidence.rows
    .map(([k, v]) => `<tr class="border-b border-white/5 last:border-0"><th scope="row" class="p-5 align-top font-bold text-on-surface">${e(k)}</th><td class="p-5 font-body-md text-on-surface-variant">${e(v)}</td></tr>`)
    .join("");
  return `<section class="${wrap}"><h2 class="${h2}">The experience behind my services</h2><p class="font-body-lg text-on-surface-variant max-w-3xl mb-10">I've led three engineering teams of about 10 to 12 people, worked directly with CEOs and founders, and owned delivery from first requirements to production. The services I offer are built on this work.</p><ol class="space-y-4">${cards}</ol></section><section class="${wrap}"><h2 class="${h2}">${e(ctoEvidence.title)}</h2><p class="font-body-lg text-on-surface-variant max-w-3xl mb-10">${e(ctoEvidence.intro)}</p><div class="glass-card rounded-2xl overflow-x-auto"><table class="w-full text-left border-collapse"><thead><tr class="border-b border-white/10">${ctoEvidence.head.map((h) => `<th scope="col" class="p-5 font-bold text-on-surface">${e(h)}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div><p class="mt-8"><a href="/services/fractional-cto" class="text-primary font-bold inline-flex items-center gap-2">See how I work as a fractional CTO <span class="material-symbols-outlined text-[20px]">arrow_forward</span></a></p></section>`;
}
