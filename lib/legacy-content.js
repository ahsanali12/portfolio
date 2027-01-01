import fs from "node:fs";
import { servicePages } from "./service-pages";
import path from "node:path";
import { clientRating, testimonialsFor } from "./testimonials";
import { polishHtml } from "./polish-html";
import { caseStudyDetails, caseStudySummary } from "./case-study-html";
import { careerSection } from "./about-html";
import { caseStudyGuide, contactSteps, servicesGuide } from "./listing-html";
import { skillsSection } from "./mentorship-html";
import { homeFaq, servicesFaq, contactFaq, mentorshipFaq, researchFaq } from "./faq";

const rootDir = process.cwd();

const routeMap = {
  "home.html": "/",
  "about.html": "/about",
  "services.html": "/services",
  "case-studies.html": "/case-studies",
  "reeserach.html": "/research",
  "mentorship.html": "/mentorship",
  "contact.html": "/contact",
  "platform-modernization.html": "/case-studies/platform-modernization",
  "saas-scaling.html": "/case-studies/saas-scaling",
  "gen-ai.html": "/case-studies/gen-ai",
};

function readLegacyFile(fileName) {
  return fs.readFileSync(path.join(rootDir, fileName), "utf8");
}

/**
 * Handles nested <main> tags by counting opening/closing pairs.
 */
function extractMain(html) {
  const start = html.indexOf("<main");
  if (start === -1) return "";
  let depth = 0;
  let i = start;
  while (i < html.length) {
    const nextOpen = html.indexOf("<main", i);
    const nextClose = html.indexOf("</main>", i);
    if (nextClose === -1) break;
    if (nextOpen !== -1 && nextOpen < nextClose) {
      depth++;
      i = nextOpen + 5;
    } else {
      depth--;
      const endPos = nextClose + 7;
      if (depth === 0) return html.slice(start, endPos);
      i = endPos;
    }
  }
  return "";
}

/**
 * gen-ai.html places its hero section OUTSIDE <main> (uses <header> + <section> before <main>).
 * Extract from the first <header> through </main> to capture the full page content.
 */
function extractGenAiContent(html) {
  const heroStart = html.indexOf("<header");
  const mainEnd = html.indexOf("</main>");
  if (heroStart === -1 || mainEnd === -1) return extractMain(html);
  return html.slice(heroStart, mainEnd + 7);
}

/**
 * Remove duplicate atmospheric elements already handled by the global layout/VisualEffects.
 */
function stripAtmosphericElements(content) {
  content = content.replace(/<div[^>]+\barchitecture-grid\b[^>]*>\s*<\/div>/g, "");
  content = content.replace(/<div[^>]+id="stream-container"[^>]*>\s*<\/div>/g, "");
  content = content.replace(/<div[^>]+id="orb-(?:1|2)"[^>]*>\s*<\/div>/g, "");
  content = content.replace(/<div[^>]+id="cursor-glow"[^>]*>\s*<\/div>/g, "");
  content = content.replace(/<div[^>]+class="mouse-glow"[^>]*>\s*<\/div>/g, "");
  content = content.replace(/<div[^>]+\batmospheric-orb\b[^>]*>\s*<\/div>/g, "");
  return content;
}

/**
 * Remove classes that break layout when the legacy <main> is rendered inside Next.js context:
 * - overflow-hidden: clips background animations
 * - max-w-container-max + mx-auto: creates a "bordered child container" effect
 * Extra classes can be removed per-page (e.g., pt-20 for contact).
 */
function fixMainTag(content, extraRemove = []) {
  const mainTagMatch = content.match(/<main[\s\S]*?>/);
  if (!mainTagMatch) return content;
  const mainTag = mainTagMatch[0];
  const remove = new Set(["overflow-hidden", "max-w-container-max", "mx-auto", ...extraRemove]);
  const fixedMainTag = mainTag.replace(/class="([^"]*)"/, (_, classes) => {
    const kept = classes
      .split(/\s+/)
      .filter((c) => c && !remove.has(c))
      .join(" ");
    return `class="${kept}"`;
  });
  return content.replace(mainTag, fixedMainTag);
}

function normalizeLinks(content) {
  return content.replace(/href="([a-z0-9-]+\.html)"/g, (_, file) => {
    const route = routeMap[file] || "/";
    return `href="${route}"`;
  });
}

function convertActionButton(content, label, href) {
  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(
    `<button([^>]*)>\\s*${escaped}\\s*<\\/button>`,
    "g",
  );
  return content.replace(regex, `<a href="${href}"$1>${label}</a>`);
}

export const escapeHtml = (t) =>
  String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Average client rating as visible text, linking to all rated reviews on /about.
function ratingLine() {
  return `<a href="/about#client-reviews" class="inline-flex items-center gap-2 mt-6 text-on-surface-variant hover:text-primary transition-colors"><span class="material-symbols-outlined text-[22px] text-[#f5b301]" style="font-variation-settings:'FILL' 1">star</span><span><strong class="text-on-surface">${clientRating.value} out of 5</strong> average from ${clientRating.count} client ratings</span></a>`;
}

export function testimonialsSection(list, label = "Client Feedback", title = "What People I've Worked With Say") {
  if (!list.length) return "";
  const quoteIcon = '<span class="material-symbols-outlined text-[32px]">format_quote</span>';
  const cards = list
    .map(
      (t, i) => `<div class="glass-card p-8 md:p-10 rounded-2xl flex flex-col justify-between hover:bg-surface-container transition-all group${i === 1 ? " border-primary/20" : ""}"><div><div class="flex items-center justify-between mb-4"><div class="text-secondary opacity-80">${quoteIcon}</div>${t.rating ? `<div class="flex text-[#f5b301]" role="img" aria-label="Rated ${t.rating} out of 5">${'<span class="material-symbols-outlined text-[20px]" style="font-variation-settings:\'FILL\' 1">star</span>'.repeat(t.rating)}${'<span class="material-symbols-outlined text-[20px] opacity-30">star</span>'.repeat(5 - t.rating)}</div>` : ""}</div><p class="font-body-lg italic text-on-surface leading-relaxed mb-8">"${escapeHtml(t.quote)}"</p></div><div class="border-t border-outline-variant/30 pt-6"><div class="text-sm font-bold text-on-surface">${escapeHtml(t.name ? `${t.name}, ${t.role}` : t.role)}</div><div class="text-xs text-on-surface-variant uppercase tracking-widest">${escapeHtml(t.context)}</div></div></div>`,
    )
    .join("");
  const showRating = list.some((t) => t.rating);
  const cols = list.length === 1 ? "md:grid-cols-1 max-w-3xl mx-auto" : list.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2";
  return `<section${showRating ? ' id="client-reviews"' : ""} class="relative z-10 scroll-mt-24 py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto"><div class="text-center mb-16 reveal-up"><h2 class="font-label-md text-tertiary uppercase tracking-[0.3em] mb-4">${label}</h2><h3 class="font-headline-lg text-headline-md md:text-headline-lg text-on-surface">${title}</h3>${showRating ? ratingLine() : ""}</div><div class="grid grid-cols-1 ${cols} gap-gutter reveal-up">${cards}</div></section>`;
}

// Escapes an FAQ answer, then turns [text](url) into links so sources can be shown.
const faqLinks = (text) =>
  escapeHtml(text).replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)/g, (_, label, href) =>
    `<a href="${href}"${href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""} class="text-primary underline underline-offset-4 hover:opacity-80">${label}</a>`);

export function faqSection(items, title) {
  const rows = items
    .map(
      (i) => `<details class="glass-card rounded-2xl p-6 md:p-8 group"><summary class="flex items-center justify-between gap-6 cursor-pointer list-none"><h3 class="font-headline-md text-xl md:text-2xl text-on-surface">${escapeHtml(i.q)}</h3><span class="material-symbols-outlined text-primary transition-transform group-open:rotate-45 shrink-0">add</span></summary><p class="font-body-lg text-body-lg text-on-surface-variant mt-4 leading-relaxed">${faqLinks(i.a)}</p></details>`,
    )
    .join("");
  return `<section id="faq" class="relative z-10 scroll-mt-24 py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto"><div class="text-center mb-16 reveal-up"><h2 class="font-label-md text-primary uppercase tracking-[0.3em] mb-4">FAQ</h2><h3 class="font-headline-lg text-headline-md md:text-headline-lg text-on-surface">${title}</h3></div><div class="max-w-4xl mx-auto space-y-4 reveal-up">${rows}</div></section>`;
}

const CALENDLY_URL = "https://calendly.com/devahsanali/30min";

// Turn a <button> or internal <a> CTA into a direct Calendly link (opens in a new tab).
function toCalendly(content, label) {
  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const btn = new RegExp(`<button([^>]*)>\\s*${escaped}\\s*(<span[^>]*>[^<]*<\\/span>)?\\s*<\\/button>`, "g");
  content = content.replace(btn, (_, attrs, icon) => `<a href="${CALENDLY_URL}" target="_blank" rel="noreferrer"${attrs}>${label}${icon ? " " + icon : ""}</a>`);
  const link = new RegExp(`<a\\s+href="[^"]*"([^>]*)>\\s*${escaped}\\s*(<span[^>]*>[^<]*<\\/span>)?\\s*<\\/a>`, "g");
  return content.replace(link, (full, attrs, icon) =>
    full.includes(CALENDLY_URL) ? full : `<a href="${CALENDLY_URL}" target="_blank" rel="noreferrer"${attrs.replace(/\s(target|rel)="[^"]*"/g, "")}>${label}${icon ? " " + icon : ""}</a>`);
}

// "Who I work with": regions, each backed by real work. No city or home-country mentions.
export function whoIWorkWithSection() {
  const regions = [
    ["flag", "United States & Canada", "Startups and growing SaaS companies. I currently lead development of a US multi-vendor platform, including its AI workflow system."],
    ["shield", "UK & Europe", "Remote engagements with GDPR-aware data handling from day one: collect only what you need, keep data where it must live, and make export and deletion easy."],
    ["account_balance_wallet", "Gulf (UAE, Saudi Arabia, Qatar)", "Product and platform builds. For a UAE client I designed and built a trading platform and its trading engine from scratch."],
    ["speed", "Australia", "Legacy modernization at scale: an e-commerce and CRM platform serving about 1M users, ~60% faster and ~$6k/month cheaper to run."],
  ];
  const cards = regions
    .map(([icon, title, text]) => `<div class="glass-card p-8 rounded-2xl"><span class="material-symbols-outlined text-primary mb-4 block">${icon}</span><h4 class="font-headline-md text-lg text-on-surface mb-2">${title}</h4><p class="text-on-surface-variant text-sm leading-relaxed">${text}</p></div>`)
    .join("");
  return `<section class="relative z-10 py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto"><div class="text-center mb-12 reveal-up"><h2 class="font-label-md text-primary uppercase tracking-[0.3em] mb-4">Who I work with</h2><h3 class="font-headline-lg text-headline-md md:text-headline-lg text-on-surface">Remote, across time zones that overlap yours</h3></div><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter reveal-up">${cards}</div></section>`;
}

// Focused reviews and AI offers (service pages with a hub). Lists whatever exists, so pages appear as they're added.
export function focusedOffersSection() {
  const items = Object.entries(servicePages).filter(([, o]) => o.hub);
  if (!items.length) return "";
  const cards = items
    .map(([slug, o]) => `<a href="/services/${slug}" class="glass-card rounded-2xl p-6 flex items-start gap-4 hover:border-primary/40 transition-all"><span class="material-symbols-outlined text-primary">${o.icon}</span><span><span class="block font-headline-md text-lg text-on-surface mb-1">${o.navTitle}</span><span class="block text-sm text-on-surface-variant">${o.description}</span></span></a>`)
    .join("");
  return `<section class="relative z-10 py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto"><div class="text-center mb-12 reveal-up"><h2 class="font-label-md text-primary uppercase tracking-[0.3em] mb-4">Focused offers</h2><h3 class="font-headline-lg text-headline-md md:text-headline-lg text-on-surface">Fixed-scope reviews and AI services</h3></div><div class="grid grid-cols-1 md:grid-cols-2 gap-gutter reveal-up">${cards}</div></section>`;
}

export function ctaSection(title, text) {
  return `<section class="relative z-10 py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-20"><div class="reveal-up glass-card rounded-[2rem] p-8 md:p-20 text-center relative overflow-hidden"><div class="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div><h2 class="font-headline-lg text-headline-md md:text-headline-lg mb-6">${title}</h2><p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-10">${text}</p><div class="flex flex-col md:flex-row gap-4 justify-center"><a href="${CALENDLY_URL}" target="_blank" rel="noreferrer" class="bg-primary text-on-primary px-8 py-4 rounded-xl font-label-md text-label-md font-bold transition-all inline-flex items-center justify-center gap-2 hover:scale-105 whitespace-nowrap">Book a Free 30-Min Call</a><a href="/case-studies" class="bg-transparent border border-outline/30 text-on-surface px-8 py-4 rounded-xl font-label-md text-label-md font-bold transition-all inline-flex items-center justify-center hover:bg-white/10">View Case Studies</a></div></div></section>`;
}

function appendBeforeMainClose(content, html) {
  const idx = content.lastIndexOf("</main>");
  return idx === -1 ? content + html : content.slice(0, idx) + html + content.slice(idx);
}

function standardizeActionLink(content, label, className) {
  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`<a[^>]*>\\s*${escaped}\\s*<\\/a>`, "g");
  return content.replace(regex, (fullTag) => {
    // Keep intentionally plain-text CTAs (e.g., contact card inline links) untouched.
    if (/class="[^"]*\btext-current\b[^"]*\bno-underline\b[^"]*"/.test(fullTag)) {
      return fullTag;
    }
    const href = fullTag.match(/\shref="[^"]*"/)?.[0] || "";
    const target = fullTag.match(/\starget="[^"]*"/)?.[0] || "";
    const rel = fullTag.match(/\srel="[^"]*"/)?.[0] || "";
    return `<a${href}${target}${rel} class="${className}">${label}</a>`;
  });
}

function standardizeAllActionCtas(content) {
  const primaryCta =
    "bg-primary text-on-primary px-8 py-4 rounded-xl font-label-md text-label-md font-bold transition-all inline-flex items-center justify-center gap-2 hover:scale-105";
  const secondaryCta =
    "bg-transparent border border-outline/30 text-on-surface px-8 py-4 rounded-xl font-label-md text-label-md font-bold transition-all inline-flex items-center justify-center hover:bg-white/10";

  [
    "Book CTO Consultation",
    "Book Consultation",
    "Schedule Strategy Call",
    "Book Strategy Call",
    "Schedule Audit",
    "Get Started",
    "Request Advisory",
    "Inquire for Mentorship",
    "Contact",
  ].forEach((label) => {
    content = standardizeActionLink(content, label, primaryCta);
  });

  [
    "Explore Services",
    "Explore Case Studies",
    "View Case Studies",
    "View More Studies",
    "View More Case Studies",
    "View Curriculum Advisory",
    "View Industry Work",
    "View Success Stories",
  ].forEach((label) => {
    content = standardizeActionLink(content, label, secondaryCta);
  });

  return content;
}

function getHome2Section() {
  const html = readLegacyFile("home2.html");
  const from = "<!-- Section 2: Strategic Authority (About Integration) -->";
  const to = "<!-- Section 3: Impact in Numbers -->";
  const start = html.indexOf(from);
  const end = html.indexOf(to);
  return html.slice(start, end);
}

function getHome2ValidationSection() {
  const html = readLegacyFile("home2.html");
  const from = "<section class=\"relative z-10 py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto\">";
  const to = "<!-- Final CTA Section -->";
  const start = html.indexOf(from);
  const end = html.indexOf(to);
  return html.slice(start, end);
}

export function getPageMain(fileName, options = {}) {
  const rawHtml = readLegacyFile(fileName);

  // gen-ai.html hero is OUTSIDE <main>; use special extractor to capture it
  let content = fileName === "gen-ai.html"
    ? extractGenAiContent(rawHtml)
    : extractMain(rawHtml);

  // Strip duplicate atmospheric elements (already rendered globally by layout)
  content = stripAtmosphericElements(content);

  // Fix <main> tag: remove classes that break layout in Next.js nested context.
  // Also strip pt-20 for contact (page wrapper already handles header clearance).
  const extraMainClassesToRemove = [];
  if (fileName === "contact.html") extraMainClassesToRemove.push("pt-20");
  if (fileName === "about.html") extraMainClassesToRemove.push("bg-surface-dim");
  content = fixMainTag(content, extraMainClassesToRemove);
  
  if (["saas-scaling.html", "gen-ai.html"].includes(fileName)) {
    content = addMainClasses(content, ["max-w-container-max", "mx-auto"]);
  }

  content = normalizeLinks(content);

  /* ─── HOME ─── */
  if (fileName === "home.html") {
    // Fix badge row vertical alignment
    content = content.replace(
      'class="flex flex-wrap gap-3 mb-8 reveal-up"',
      'class="flex flex-wrap gap-3 mb-8 reveal-up items-center"'
    );

    // Update outdated CTA text to match current site wording.
    content = content.replace(/Download Services Guide/g, "Explore Services");

    const oldFrom = "<!-- Section 2: Strategic Authority (About Integration) -->";
    const oldTo = "<!-- Section 3: Impact in Numbers -->";
    const start = content.indexOf(oldFrom);
    const end = content.indexOf(oldTo);
    if (start !== -1 && end !== -1) {
      content = `${content.slice(0, start)}${getHome2Section()}${content.slice(end)}`;
    }
    // Real, approved testimonials only (see lib/testimonials.js). Hidden while empty.
    content = content.replace("<!-- Final CTA Section -->", `${whoIWorkWithSection()}${testimonialsSection(testimonialsFor("home"))}${faqSection(homeFaq, "Questions Founders Ask Before We Work Together")}<!-- Final CTA Section -->`);
    content = toCalendly(content, "Book CTO Consultation");
    content = toCalendly(content, "Book a Free 30-Min Call");
    content = convertActionButton(content, "Explore Case Studies", "/case-studies");
    content = toCalendly(content, "Schedule Strategy Call");
    content = convertActionButton(content, "Explore Services", "/services");
  }

  /* ─── SERVICES ─── */
  if (fileName === "services.html") {
    content = toCalendly(content, "Book Consultation");
    content = convertActionButton(content, "View Case Studies", "/case-studies");
    content = content.replace("<!-- CTA Section -->", `${servicesGuide()}${focusedOffersSection()}${whoIWorkWithSection()}${faqSection(servicesFaq, "Questions About Working Together")}<!-- CTA Section -->`);
  }

  /* ─── CASE STUDIES ─── */
  if (fileName === "case-studies.html") {
    content = content.replace("<!-- Final CTA -->", caseStudyGuide());
    // Keep case studies aligned with site-wide content width.
    content = addMainClasses(content, ["max-w-container-max", "mx-auto"]);

    // Add SaaS CTA at the bottom of the Business Outcomes block.
    content = content.replace(
      '\n                </div>\n              </div>\n            </div>\n          </div>\n          <div class="lg:col-span-5 order-1 lg:order-2 space-y-8">',
      '\n                </div>\n              </div>\n              <div class="mt-10 flex justify-end"><a href="/case-studies/saas-scaling" class="group/btn flex items-center gap-2 text-primary font-bold hover:scale-105 transition-transform">View Full Technical Brief<span class="material-symbols-outlined transition-transform group-hover/btn:translate-x-1">arrow_forward</span></a></div>\n            </div>\n          </div>\n          <div class="lg:col-span-5 order-1 lg:order-2 space-y-8">',
    );

    // Remove the SaaS CTA that sits under the image (keep this section CTA-free).
    content = content.replace(
      /\s*<div class="flex justify-start">[\s\S]*?href="\/case-studies\/saas-scaling"[\s\S]*?<\/div>/,
      "",
    );

    // Remove any existing bottom Gen-AI CTA block (we reinsert it higher in the section).
    content = content.replace(
      /\s*<div class="mt-12 flex justify-center reveal-up">[\s\S]*?href="\/case-studies\/gen-ai"[\s\S]*?<\/div>/,
      "",
    );

     // Case Study 1: replace <button> with proper <a> link
     content = content.replace(
       /<button\s+class="group\/btn[^>]*>[\s\S]*?View Full Technical Brief[\s\S]*?<\/button>/,
       '<a href="/case-studies/platform-modernization" class="group/btn flex items-center gap-2 text-primary font-bold hover:scale-105 transition-transform">View Full Technical Brief<span class="material-symbols-outlined transition-transform group-hover/btn:translate-x-1">arrow_forward</span></a>',
     );

     // Case Study 4 (Gen AI): place CTA directly under "Real-time dynamic rerouting enabled."
     content = content.replace(
       /(PII masking and guardrails built in\.<\/span\s*>[\s\S]*?<\/div>)/,
       `$1\n                  <div class="mt-8 flex justify-start">\n                    <a href="/case-studies/gen-ai" class="group/btn flex items-center gap-2 text-primary font-bold hover:scale-105 transition-transform">View Full Technical Brief<span class="material-symbols-outlined transition-transform group-hover/btn:translate-x-1">arrow_forward</span></a>\n                  </div>`,
     );

     content = toCalendly(content, "Schedule Strategy Call");
     content = convertActionButton(content, "Explore Services", "/services");
   }

  /* ─── CASE STUDY DETAIL: PLATFORM MODERNIZATION ─── */
  if (fileName === "platform-modernization.html") {
    content = toCalendly(content, "Book Strategy Call");
    content = toCalendly(content, "Schedule Audit");
    content = content.replace("<!-- The Challenge -->", caseStudySummary("platform-modernization"));
    content = content.replace("<!-- Final Thoughts / CTA -->", `${caseStudyDetails("platform-modernization")}${testimonialsSection(testimonialsFor("platform-modernization"), "Client Feedback", "From the Client")}<!-- Final Thoughts / CTA -->`);
    content = convertActionButton(content, "View More Case Studies", "/case-studies");
  }

  /* ─── CASE STUDY DETAIL: SAAS SCALING ─── */
  if (fileName === "saas-scaling.html") {
    content = content.replace("<!-- Scaling Challenges -->", caseStudySummary("saas-scaling"));
    content = content.replace("<!-- Final Outcomes CTA -->", caseStudyDetails("saas-scaling"));
    content = toCalendly(content, "Book Strategy Call");
    content = convertActionButton(content, "View More Studies", "/case-studies");
  }

  /* ─── CASE STUDY DETAIL: GEN AI ─── */
  if (fileName === "gen-ai.html") {
    content = content.replace("<!-- Detailed Content -->", caseStudySummary("gen-ai"));
    content += caseStudyDetails("gen-ai");
    content = toCalendly(content, "Book Strategy Call");
    content += testimonialsSection(testimonialsFor("gen-ai"), "Client Feedback", "From the Client");
    content += ctaSection("Want AI that actually works in production?", "I design and ship LLM and RAG systems with guardrails, measured results and controlled costs. Start with a free 30-minute call about your use case.");
    content = content.replace(
      '<pre><code>{',
      '<pre class="overflow-x-auto whitespace-pre-wrap break-words"><code class="break-words">{',
    );
  }

  /* ─── ABOUT ─── */
  if (fileName === "about.html") {
    content = appendBeforeMainClose(content, careerSection());
    content = appendBeforeMainClose(content, testimonialsSection(testimonialsFor("about"), "Leadership", "What CEOs, Founders and Teams Say"));
    content = appendBeforeMainClose(content, ctaSection("Need a technical leader who has done this before?", "Architecture review, Laravel upgrade, AI-built app rescue or ongoing technical leadership: start with a free 30-minute call and I'll tell you honestly what I'd do first."));
  }

  /* ─── RESEARCH ─── */
  if (fileName === "reeserach.html") {
    // Replace ONLY the newsletter/CTA section via its unique HTML comment
    content = content.replace(
      /<!-- Newsletter \/ CTA -->[\s\S]*?<\/section>/,
      `${faqSection(researchFaq, "AI in Production Questions")}<section class="relative z-10 py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-20"><div class="reveal-up glass-card rounded-[2rem] p-12 md:p-20 text-center relative overflow-hidden"><div class="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div><h2 class="font-headline-lg text-headline-lg mb-6">Launching an AI feature soon?</h2><p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-10">Book a free 30-minute call. Show me what you have, and I'll tell you what I'd fix before customers see it.</p><div class="flex flex-col md:flex-row gap-4 justify-center"><a href="https://calendly.com/devahsanali/30min" target="_blank" rel="noreferrer" class="bg-primary text-on-primary px-8 py-4 rounded-xl font-label-md text-label-md font-bold hover:brightness-110 transition-all">Book a Call</a><a href="/services" class="bg-white/5 backdrop-blur-md border border-white/10 text-on-surface px-8 py-4 rounded-xl font-label-md text-label-md font-bold hover:bg-white/10 transition-all">Explore Services</a></div></div></section>`,
    );
  }

  /* ─── MENTORSHIP ─── */
  if (fileName === "mentorship.html") {
    content = content.replace("<!-- CTA Section -->", `${testimonialsSection(testimonialsFor("mentorship"), "Feedback", "From Engineers and Students")}${faqSection(mentorshipFaq, "Mentorship Questions")}<!-- CTA Section -->`);
    content = content.replace("<!-- Bento Grid Highlights -->", skillsSection());
    content = convertActionButton(content, "View Curriculum Advisory", "/case-studies");
    content = convertActionButton(content, "Inquire for Mentorship", "https://www.linkedin.com/in/muhammad-ahsan-ali\" target=\"_blank\" rel=\"noreferrer");
    content = convertActionButton(content, "Request Advisory", "https://www.linkedin.com/in/muhammad-ahsan-ali\" target=\"_blank\" rel=\"noreferrer");
    content = convertActionButton(content, "View Success Stories", "/case-studies");
    content = content.replace(/View Curriculum Advisory|View Success Stories/g, "View Industry Work");
   }

  /* ─── CONTACT ─── */
  if (fileName === "contact.html") {
    content = content.replace("<!-- Final Immersive Contact Action -->", `${contactSteps()}${faqSection(contactFaq, "Before You Book")}`);
    ["Get Started", "Schedule Audit", "Request Report", "Explore Vision", "Scale My Team"].forEach((label) => {
      content = content.replace(
        label,
        `<a href="https://calendly.com/devahsanali/30min" target="_blank" rel="noreferrer" class="text-current no-underline hover:text-current">${label}</a>`,
      );
    });


    // Keep Scale My Team color consistent with primary action styling.
    content = content.replace(
      /(<div\s+class="flex items-center\s+)text-secondary(\s+font-label-md\s+group-hover:gap-2\s+transition-all">\s*<a[^>]*>Scale My Team<\/a>)/,
      "$1text-primary$2",
    );

    // Fix "Send an Inquiry" button with regex to handle newline between href and class
    content = content.replace(
      /href="\/contact"(\s+)class="bg-primary text-on-primary px-8 py-3 rounded-full[^"]*"/,
      'href="https://calendly.com/devahsanali/30min" target="_blank" rel="noreferrer" class="bg-primary text-on-primary px-8 py-4 rounded-xl font-label-md text-label-md font-bold transition-all inline-flex items-center justify-center gap-2 hover:scale-105 hover:shadow-[0_0_20px_rgba(173,198,255,0.4)] min-w-[200px]"',
    );

    // Fix "View Services" button with regex
    content = content.replace(
      /href="\/services"(\s+)class="bg-transparent border border-outline\/30 text-on-surface px-8 py-3 rounded-full[^"]*"/,
      'href="/services" class="bg-transparent border border-outline/30 text-on-surface px-8 py-4 rounded-xl font-label-md text-label-md font-bold hover:bg-white/10 transition-all inline-flex items-center justify-center min-w-[200px]"',
    );
  }

  // Keep CTA sizing, spacing, radius and typography consistent site-wide.
  content = standardizeAllActionCtas(content);
  content = finalConsistencyPass(content);
  if (options.dateModified) {
    const label = new Date(options.dateModified + "T00:00:00Z").toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
    content = content.replace(/(<\/h1>)/, `$1<p class="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest mt-4">Last updated <time datetime="${options.dateModified}">${label}</time></p>`);
  }
 
   return polishHtml(content);
}

const PRIMARY_LABEL = "Book a Free 30-Min Call";
const LABEL_MAP = {
  "Book CTO Consultation": PRIMARY_LABEL,
  "Book Consultation": PRIMARY_LABEL,
  "Schedule Strategy Call": PRIMARY_LABEL,
  "Book Strategy Call": PRIMARY_LABEL,
  "Schedule Audit": PRIMARY_LABEL,
  "Book a Call": PRIMARY_LABEL,
  "Schedule call": PRIMARY_LABEL,
  "Explore Case Studies": "View Case Studies",
  "View More Studies": "View Case Studies",
  "View More Case Studies": "View Case Studies",
  "Explore Services": "View Services",
  "View All Services": "View Services",
};

// One radius scale for cards, one set of button labels across every page.
function finalConsistencyPass(content) {
  // Cards: 16px for regular cards, 32px for large panels. Circles and buttons untouched.
  content = content.replace(/<(div|article|section|li|blockquote)\b([^>]*?)class="([^"]*\bglass-card\b[^"]*)"/g, (full, tag, pre, cls) => {
    if (/\brounded-full\b/.test(cls)) return full;
    const large = /rounded-\[(2rem|3rem|2\.5rem|32px|40px|48px)\]|rounded-3xl/.test(cls);
    const cleaned = cls.replace(/\s*\brounded(-(none|sm|md|lg|xl|2xl|3xl|\[[^\]]+\]))?(?=\s|$)/g, "").trim();
    return `<${tag}${pre}class="${cleaned} ${large ? "rounded-[2rem]" : "rounded-2xl"}"`;
  });

  // Images: lazy-load everything except the above-the-fold portrait.
  content = content.replace(/<img\b(?![^>]*\bloading=)([^>]*)>/g, (full, attrs) =>
    /muhammad-ahsan-ali/.test(attrs) ? `<img fetchpriority="high"${attrs}>` : `<img loading="lazy" decoding="async"${attrs}>`);

  // Images: reserve the right space before they load, so the page doesn't jump.
  content = content.replace(/<img\b(?![^>]*\bwidth=)([^>]*\bsrc="(\/images\/[^"]+)"[^>]*)>/g, (full, attrs, src) => {
    const size = /muhammad-ahsan-ali/.test(src) ? 800 : 512;
    return `<img width="${size}" height="${size}"${attrs}>`;
  });

  // Button labels: same wording for the same destination.
  content = content.replace(/(<a\b[^>]*>)(\s*)([^<]+?)(\s*)(<span[^>]*>[^<]*<\/span>)?(\s*)<\/a>/g, (full, open, s1, label, s2, icon, s3) => {
    if (/\btext-current\b/.test(open)) return full; // inline card links on Contact keep their own labels
    const mapped = LABEL_MAP[label.trim()];
    if (!mapped) return full;
    const tag = mapped === PRIMARY_LABEL && !/whitespace-nowrap/.test(open) ? open.replace(/class="/, 'class="whitespace-nowrap ') : open;
    return `${tag}${s1}${mapped}${s2}${icon || ""}${s3}</a>`;
  });
  return content;
}

function addMainClasses(content, classesToAdd = []) {
  const mainTagMatch = content.match(/<main[\s\S]*?>/);
  if (!mainTagMatch) return content;
  const mainTag = mainTagMatch[0];
  const fixedMainTag = mainTag.replace(/class="([^"]*)"/, (_, classes) => {
    const set = new Set(classes.split(/\s+/).filter(Boolean));
    classesToAdd.forEach((c) => set.add(c));
    return `class="${Array.from(set).join(" ")}"`;
  });
  return content.replace(mainTag, fixedMainTag);
}
