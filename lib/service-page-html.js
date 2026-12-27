import { servicePages } from "./service-pages";
import { serviceNames, serviceTables } from "./service-extras";
import { polishHtml } from "./polish-html";
import { lastModified } from "./page-dates";
import { formatDate } from "./blog-html";
import { testimonials } from "./testimonials";
import { caseStudies } from "./case-study-data";
import { postsForPath } from "./blog-posts";
import { escapeHtml as e, testimonialsSection, faqSection, ctaSection } from "./legacy-content";

// Escapes text, then turns internal markdown links ([words](/path)) into anchors.
const withLinks = (text) =>
  e(text).replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, '<a href="$2" class="text-primary underline underline-offset-4 hover:opacity-80">$1</a>');

const CALENDLY_URL = "https://calendly.com/devahsanali/30min";
const PRIMARY_BTN =
  "bg-primary text-on-primary px-8 py-4 rounded-xl font-label-md text-label-md font-bold transition-all inline-flex items-center justify-center gap-2 hover:scale-105";
const SECONDARY_BTN =
  "bg-transparent border border-outline/30 text-on-surface px-8 py-4 rounded-xl font-label-md text-label-md font-bold transition-all inline-flex items-center justify-center hover:bg-white/10";
const SECTION = "relative z-10 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto";

// Verified headline numbers for each case study (same figures as the case study pages).
const proofStats = {
  "platform-modernization": [
    ["~60%", "Faster load times"],
    ["~$6k", "Saved on servers / month"],
    ["~1M", "Users served"],
  ],
  "gen-ai": [
    ["85%", "Tier-1 queries handled"],
    ["92%", "Customer satisfaction"],
    ["Masked", "Personal data before the model"],
  ],
  "saas-scaling": [
    ["1000s", "Active users"],
    ["Multi-vendor", "Each vendor serves its own clients"],
    ["Live", "AI workflow system"],
  ],
};

const eyebrow = (text, color = "primary") =>
  `<h2 class="font-label-md text-${color} uppercase tracking-[0.3em] mb-4">${e(text)}</h2>`;

export function getServicePageHtml(slug) {
  const p = servicePages[slug];
  if (!p) return null;
  const study = caseStudies[p.proof];
  const testimonial = testimonials.find((t) => t.id === p.testimonialId);
  // Core service pages link to each other plus the focused offers under them (hub === slug).
  // Focused offer pages link to their hub and the pages they list in "related".
  const others = p.hub
    ? [p.hub, ...(p.related || [])].filter((s) => servicePages[s]).map((s) => [s, servicePages[s]])
    : [
        ...Object.entries(servicePages).filter(([s, o]) => o.hub === slug),
        ...Object.entries(servicePages).filter(([s, o]) => s !== slug && !o.hub),
      ];

  // The service name sits inside the h1 when the headline itself doesn't say it.
  const name = serviceNames[slug];
  const updated = lastModified(`/services/${slug}`);
  const pill = (text) =>
    `<span class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-secondary/30 bg-secondary/10 text-secondary"><span class="material-symbols-outlined text-[16px]">${p.icon}</span><span class="font-label-md text-label-md uppercase tracking-widest">${e(text)}</span></span>`;

  const hero = `<section class="${SECTION} pt-16 pb-section-gap">
  <nav aria-label="Breadcrumb" class="mb-8 font-label-md text-label-md text-on-surface-variant flex items-center gap-2 reveal-up">
    <a href="/services" class="hover:text-primary transition-colors">Services</a>
    <span class="material-symbols-outlined text-[16px]">chevron_right</span>
    <span class="text-on-surface">${e(p.navTitle)}</span>
  </nav>
  <div class="max-w-4xl reveal-up">
    ${name ? "" : `<div class="mb-6">${pill(p.eyebrow)}</div>`}
    <h1 class="font-headline-lg text-headline-lg-mobile md:text-display-lg text-on-surface mb-6 leading-tight tracking-tighter">
      ${name ? `<span class="block mb-6">${pill(name)}<span class="sr-only">: </span></span>` : ""}<span class="text-secondary breath-glow">${e(p.h1[0])}</span> ${e(p.h1[1])}
    </h1>
    <p class="font-label-md text-label-md text-on-surface-variant mb-8">By <a href="/about" class="text-on-surface hover:text-primary transition-colors">Muhammad Ahsan Ali</a>, Fractional CTO &amp; Software Architect · Updated <time datetime="${updated}">${formatDate(updated)}</time></p>
    <p class="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mb-10">${withLinks(p.intro)}</p>
    <div class="flex flex-col sm:flex-row gap-4">
      <a href="${CALENDLY_URL}" target="_blank" rel="noreferrer" data-cta="hero" class="${PRIMARY_BTN}">Book a Free 30-Min Call</a>
      <a href="${study.path}" class="${SECONDARY_BTN}">See the Case Study</a>
    </div>
  </div>
</section>`;

  const problems = `<section class="${SECTION} pb-section-gap">
  <div class="mb-12 reveal-up">${eyebrow("Sound familiar?", "tertiary")}<h3 class="font-headline-lg text-headline-md md:text-headline-lg text-on-surface">Problems I solve</h3></div>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter reveal-up">
    ${p.problems
      .map(
        (x) => `<div class="glass-card rounded-2xl p-8">
      <div class="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 border border-primary/20"><span class="material-symbols-outlined text-primary">${x.icon}</span></div>
      <h4 class="font-headline-md text-xl text-on-surface mb-3">${e(x.title)}</h4>
      <p class="font-body-md text-on-surface-variant">${e(x.text)}</p>
    </div>`,
      )
      .join("")}
  </div>
</section>`;

  const offer = `<section class="${SECTION} pb-section-gap">
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-gutter">
    <div class="glass-card rounded-2xl p-8 md:p-12 reveal-up">
      ${eyebrow("What you get")}
      <h3 class="font-headline-md text-2xl md:text-3xl text-on-surface mb-8">Deliverables</h3>
      <ul class="space-y-5">
        ${p.deliverables
          .map(
            (d) => `<li class="flex gap-4"><span class="material-symbols-outlined text-secondary shrink-0">check_circle</span><span class="font-body-lg text-on-surface-variant">${e(d)}</span></li>`,
          )
          .join("")}
      </ul>
    </div>
    <div class="glass-card rounded-2xl p-8 md:p-12 reveal-up">
      ${eyebrow("How it works", "secondary")}
      <h3 class="font-headline-md text-2xl md:text-3xl text-on-surface mb-8">From first call to results</h3>
      <ol class="space-y-8">
        ${p.steps
          .map(
            (s, i) => `<li class="flex gap-5"><span class="w-10 h-10 shrink-0 rounded-full border border-primary/30 bg-primary/10 text-primary font-bold flex items-center justify-center">${i + 1}</span><div><h4 class="font-headline-md text-xl text-on-surface mb-2">${e(s.title)}</h4><p class="font-body-md text-on-surface-variant">${e(s.text)}</p></div></li>`,
          )
          .join("")}
      </ol>
    </div>
  </div>
</section>`;

  const proof = `<section class="${SECTION} pb-section-gap">
  <div class="mb-12 reveal-up">${eyebrow("Proof", "secondary")}<h3 class="font-headline-lg text-headline-md md:text-headline-lg text-on-surface">A real result</h3></div>
  <a href="${study.path}" class="block glass-card rounded-[2rem] p-8 md:p-12 hover:border-primary/40 transition-all reveal-up">
    <h4 class="font-headline-md text-2xl md:text-3xl text-on-surface mb-4">${e(study.title.replace(/^Case Study:\s*/, ""))}</h4>
    <p class="font-body-lg text-on-surface-variant max-w-3xl mb-10">${e(study.description)}</p>
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-gutter mb-10">
      ${(proofStats[p.proof] || [])
        .map(
          ([v, l]) => `<div><div class="font-display-lg text-4xl md:text-5xl text-primary breath-glow mb-2">${e(v)}</div><div class="font-label-md text-xs uppercase tracking-wider text-on-surface-variant">${e(l)}</div></div>`,
        )
        .join("")}
    </div>
    <span class="inline-flex items-center gap-2 text-primary font-bold">Read the Full Case Study <span class="material-symbols-outlined">arrow_forward</span></span>
  </a>
</section>`;

  // Optional: who the service suits, and how engagements work (pages that define them).
  const fit = p.whoFor || p.engagement
    ? `<section class="${SECTION} pb-section-gap">
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-gutter">
    ${p.whoFor ? `<div class="glass-card rounded-2xl p-8 md:p-12 reveal-up">${eyebrow("Who it's for", "tertiary")}<h3 class="font-headline-md text-2xl md:text-3xl text-on-surface mb-8">Best suited to</h3><ul class="space-y-4">${p.whoFor.map((w) => `<li class="flex gap-4"><span class="material-symbols-outlined text-tertiary shrink-0">check_circle</span><span class="font-body-lg text-on-surface-variant">${e(w)}</span></li>`).join("")}</ul></div>` : ""}
    ${p.engagement ? `<div class="glass-card rounded-2xl p-8 md:p-12 reveal-up">${eyebrow("Engagement", "secondary")}<h3 class="font-headline-md text-2xl md:text-3xl text-on-surface mb-8">How working together works</h3><dl class="space-y-5">${p.engagement.map(([k, v]) => `<div><dt class="font-bold text-on-surface mb-1">${e(k)}</dt><dd class="font-body-md text-on-surface-variant">${e(v)}</dd></div>`).join("")}</dl>${p.guideLink ? `<a href="${p.guideLink[0]}" class="inline-flex items-center gap-2 mt-8 text-primary font-bold">${e(p.guideLink[1])} <span class="material-symbols-outlined text-[20px]">arrow_forward</span></a>` : ""}</div>` : ""}
  </div>
</section>`
    : "";

  // Optional: comparison / reference tables (pages that define them).
  const tables = (p.tables || serviceTables[slug] || [])
    .map(
      (t) => `<section class="${SECTION} pb-section-gap">
  <div class="mb-8 max-w-3xl reveal-up">${eyebrow(t.eyebrow, "secondary")}<h3 class="font-headline-lg text-headline-md md:text-headline-lg text-on-surface mb-6">${e(t.title)}</h3><p class="font-body-lg text-on-surface-variant">${e(t.intro)}</p></div>
  <div class="glass-card rounded-2xl overflow-x-auto reveal-up" tabindex="0" role="region" aria-label="${e(t.title)}">
    <table class="w-full min-w-[640px] text-left border-collapse">
      <thead><tr>${t.head.map((h) => (h ? `<th scope="col" class="p-5 font-bold text-on-surface border-b border-white/10">${e(h)}</th>` : `<td class="p-5 border-b border-white/10"></td>`)).join("")}</tr></thead>
      <tbody>${t.rows.map(([k, ...cells]) => `<tr><th scope="row" class="p-5 font-bold text-on-surface align-top border-b border-white/10">${e(k)}</th>${cells.map((c) => `<td class="p-5 font-body-md text-on-surface-variant align-top border-b border-white/10">${e(c)}</td>`).join("")}</tr>`).join("")}</tbody>
    </table>
  </div>
  ${t.note ? `<p class="mt-6 font-body-md text-on-surface-variant">${e(t.note)}${t.links ? ` Sources: ${t.links.map(([h, l]) => `<a href="${h}" target="_blank" rel="noreferrer" class="text-primary underline">${e(l)}</a>`).join(", ")}.` : ""}</p>` : ""}
</section>`,
    )
    .join("");

  const feedback = testimonial ? testimonialsSection([testimonial], "Client Feedback", "From Someone I've Worked With") : "";

  const stack = `<section class="${SECTION} pb-section-gap">
  <div class="glass-card rounded-2xl p-8 md:p-12 reveal-up">
    ${eyebrow("Tools & stack", "tertiary")}
    <div class="flex flex-wrap gap-3">
      ${p.stack.map((t) => `<span class="px-4 py-2 rounded-full border border-white/10 bg-white/5 font-label-md text-label-md text-on-surface">${e(t)}</span>`).join("")}
    </div>
  </div>
</section>`;

  const related = `<section class="${SECTION} pb-section-gap">
  <div class="mb-8 reveal-up">${eyebrow("Other services")}</div>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter reveal-up">
    ${others
      .map(
        ([s, o]) => `<a href="/services/${s}" class="glass-card rounded-2xl p-6 flex items-center justify-between gap-4 hover:border-primary/40 transition-all"><span class="flex items-center gap-3"><span class="material-symbols-outlined text-primary">${o.icon}</span><span class="font-headline-md text-lg text-on-surface">${e(o.navTitle)}</span></span><span class="material-symbols-outlined text-on-surface-variant">arrow_forward</span></a>`,
      )
      .join("")}
  </div>
</section>`;

  const posts = postsForPath(`/services/${slug}`);
  const reading = posts.length
    ? `<section class="${SECTION} pb-section-gap">
  <div class="mb-8 reveal-up">${eyebrow("Related reading", "tertiary")}</div>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter reveal-up">
    ${posts
      .map(
        ([s, o]) => `<a href="/blog/${s}" class="glass-card rounded-2xl p-6 flex items-center justify-between gap-4 hover:border-primary/40 transition-all"><span class="flex items-center gap-3"><span class="material-symbols-outlined text-primary">${o.icon}</span><span class="font-headline-md text-lg text-on-surface">${e(o.title)}</span></span><span class="material-symbols-outlined text-on-surface-variant">arrow_forward</span></a>`,
      )
      .join("")}
  </div>
</section>`
    : "";

  const tool = `<section class="${SECTION} pb-section-gap"><a href="/production-readiness-score" class="reveal-up glass-card rounded-2xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-primary/40 transition-all"><span class="flex items-start gap-4"><span class="material-symbols-outlined text-secondary text-[32px]">verified_user</span><span><span class="block font-label-md text-secondary uppercase tracking-[0.3em] mb-2">Free tool</span><span class="block font-headline-md text-xl md:text-2xl text-on-surface mb-1">Is your app ready for real users?</span><span class="block font-body-md text-on-surface-variant">Get a production-readiness score out of 100 and your top fixes in 3 minutes.</span></span></span><span class="text-primary font-bold inline-flex items-center gap-2 whitespace-nowrap">Check my app <span class="material-symbols-outlined text-[20px]">arrow_forward</span></span></a></section>`;

  return polishHtml(`<main class="relative">${hero}${problems}${offer}${tables}${fit}${proof}${feedback}${stack}${reading}${tool}${faqSection(p.faq, `${e(p.navTitle)} Questions`)}${related}${ctaSection(e(p.ctaTitle), e(p.ctaText))}</main>`);
}
