import { siteConfig } from "@/config/site";

// Real last-changed date per page. Update a page's date when its content changes,
// so search engines can trust these values.
const routes = [
  { path: "", lastModified: "2026-12-22", priority: 1 },
  { path: "/services", lastModified: "2026-12-21", priority: 0.9 },
  { path: "/services/fractional-cto", lastModified: "2026-12-22", priority: 0.9 },
  { path: "/services/ai-integration", lastModified: "2026-12-23", priority: 0.9 },
  { path: "/services/saas-architecture", lastModified: "2026-12-23", priority: 0.8 },
  { path: "/services/legacy-modernization", lastModified: "2026-12-23", priority: 0.8 },
  { path: "/services/laravel-upgrade", lastModified: "2026-12-24", priority: 0.9 },
  { path: "/services/ai-app-rescue", lastModified: "2026-12-23", priority: 0.9 },
  { path: "/services/pre-pilot-technical-review", lastModified: "2026-12-23", priority: 0.9 },
  { path: "/services/vibe-coded-app-security-review", lastModified: "2026-12-23", priority: 0.9 },
  { path: "/services/ai-readiness-review", lastModified: "2026-12-23", priority: 0.9 },
  { path: "/services/ai-agents-workflow-automation", lastModified: "2026-12-23", priority: 0.8 },
  { path: "/services/ai-legacy-integration", lastModified: "2026-12-23", priority: 0.8 },
  { path: "/services/ai-infrastructure", lastModified: "2026-12-23", priority: 0.8 },
  { path: "/services/technical-due-diligence", lastModified: "2026-12-23", priority: 0.9 },
  { path: "/services/technical-founder-partner", lastModified: "2026-12-23", priority: 0.8 },
  { path: "/case-studies", lastModified: "2026-11-23", priority: 0.9 },
  { path: "/case-studies/gen-ai", lastModified: "2026-11-23", priority: 0.8 },
  { path: "/case-studies/platform-modernization", lastModified: "2026-11-23", priority: 0.8 },
  { path: "/case-studies/saas-scaling", lastModified: "2026-11-23", priority: 0.8 },
  { path: "/blog", lastModified: "2026-12-24", priority: 0.8 },
  { path: "/blog/php-8-2-end-of-life", lastModified: "2026-12-24", priority: 0.7 },
  { path: "/blog/is-laravel-8-still-supported", lastModified: "2026-12-23", priority: 0.7 },
  { path: "/blog/rocket-anything-shutdown-export-app", lastModified: "2026-12-23", priority: 0.7 },
  { path: "/blog/laravel-upgrade-cost", lastModified: "2026-12-23", priority: 0.7 },
  { path: "/blog/lovable-app-breaks-with-real-users", lastModified: "2026-12-23", priority: 0.7 },
  { path: "/blog/build-saas-mvp-non-technical-founder", lastModified: "2026-12-23", priority: 0.7 },
  { path: "/blog/technical-cofounder-vs-fractional-cto", lastModified: "2026-12-23", priority: 0.7 },
  { path: "/blog/fractional-cto-cost", lastModified: "2026-12-22", priority: 0.7 },
  { path: "/blog/rag-support-assistant-case-study", lastModified: "2026-12-23", priority: 0.7 },
  { path: "/blog/upgrade-legacy-php-without-downtime", lastModified: "2026-12-23", priority: 0.7 },
  { path: "/production-readiness-score", lastModified: "2026-11-28", priority: 0.9 },
  { path: "/about", lastModified: "2026-12-12", priority: 0.8 },
  { path: "/contact", lastModified: "2026-11-23", priority: 0.7 },
  { path: "/research", lastModified: "2026-12-11", priority: 0.6 },
  { path: "/privacy", lastModified: "2026-12-22", priority: 0.3 },
  { path: "/mentorship", lastModified: "2026-11-23", priority: 0.6 },
];

export default function sitemap() {
  return routes.map((r) => ({
    url: `${siteConfig.siteUrl}${r.path || "/"}`,
    lastModified: r.lastModified,
    changeFrequency: "monthly",
    priority: r.priority,
  }));
}
