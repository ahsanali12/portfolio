import { escapeHtml as e } from "./legacy-content";

const skills = [
  ["Reading existing code", "Most work changes a system someone else built", "Fix a small bug in an open-source project"],
  ["Data design", "Early choices decide speed and cost later", "Design a schema, then test it with 100,000 records"],
  ["Testing and releases", "Small changes ship safely and can be undone", "Set up automated tests and deployment for one project"],
  ["Security", "Every request checks who may see what", "Try to open another user's record in your own app"],
  ["Performance", "Slow pages are found before users complain", "Measure your slowest query, fix it and measure again"],
  ["Using AI well", "AI output is reviewed, tested and understood", "Explain every line before you ship it"],
  ["Explaining decisions", "Trade-offs are clear to non-technical people", "Write a one-page note on one technical choice"],
];

export function skillsSection() {
  const rows = skills
    .map(([skill, why, build], i) => `<tr class="border-b border-white/5 last:border-0"><th scope="row" class="p-5 align-top font-bold text-on-surface">${i + 1}. ${e(skill)}</th><td class="p-5 align-top text-on-surface-variant">${e(why)}</td><td class="p-5 align-top text-on-surface-variant">${e(build)}</td></tr>`)
    .join("");
  return `<section class="relative z-10 pb-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto"><h2 class="font-headline-lg text-headline-md md:text-headline-lg text-on-surface mb-4">Which skills prepare engineers for production work?</h2><p class="font-body-lg text-on-surface-variant max-w-3xl mb-10">These seven separate someone who can write code from someone a team can trust with a live system.</p><div class="glass-card rounded-2xl overflow-x-auto"><table class="w-full min-w-[640px] text-left border-collapse font-body-md text-body-md"><thead><tr class="border-b border-white/10"><th scope="col" class="p-5 text-on-surface">Skill</th><th scope="col" class="p-5 text-primary">Why it matters in production</th><th scope="col" class="p-5 text-on-surface">How to build it</th></tr></thead><tbody>${rows}</tbody></table></div><p class="font-body-md text-body-md text-on-surface-variant mt-6 max-w-3xl">See these applied to real systems in the <a href="/case-studies" class="text-primary underline">case studies</a>, or check your own app with the free <a href="/production-readiness-score" class="text-primary underline">Production-Readiness Score</a>.</p></section>`;
}
