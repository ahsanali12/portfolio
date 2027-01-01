import { siteConfig } from "@/config/site";
import { clientRating } from "@/lib/testimonials";

export function absoluteUrl(path = "/") {
  return `${siteConfig.siteUrl}${path}`;
}

const PERSON_ID = `${siteConfig.siteUrl}/#person`;
const ORG_ID = `${siteConfig.siteUrl}/#business`;
const SITE_ID = `${siteConfig.siteUrl}/#website`;
export const AREA_SERVED = ["United States", "Canada", "United Kingdom", "Ireland", "Germany", "Netherlands", "United Arab Emirates", "Saudi Arabia", "Qatar", "Australia", "Worldwide"];

const OG_IMAGE = { url: "/og-image-v2.png", width: 1200, height: 630, alt: siteConfig.title };

// Google cuts titles at about 60 characters. Keep the keyword part whole: add the full
// name when it fits, else the short name, else no suffix (the name is in the schema).
const TITLE_MAX = 60;
function withNameSuffix(title) {
  for (const name of [siteConfig.name, "Ahsan Ali"]) {
    const t = `${title} | ${name}`;
    if (t.length <= TITLE_MAX) return t;
  }
  return title;
}

export function buildMetadata({ title, description, path, keywords = [], absoluteTitle = false, type = "website", image }) {
  const fullTitle = absoluteTitle ? title : withNameSuffix(title);
  const canonical = absoluteUrl(path);
  const shareImage = image ? { url: image, width: 1200, height: 630, alt: title } : OG_IMAGE;

  return {
    title: { absolute: fullTitle },
    description,
    keywords: [...keywords, ...siteConfig.keywords],
    alternates: { canonical },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      creator: "@devahsanali",
      site: "@devahsanali",
      images: [shareImage.url],
    },
  };
}

const sameAs = () => [
  siteConfig.social.linkedin,
  siteConfig.social.github,
  siteConfig.social.x,
  siteConfig.social.wellfound,
  siteConfig.social.crunchbase,
  siteConfig.social.sessionize,
  siteConfig.social.connectively,
  siteConfig.social.contra,
  siteConfig.social.upwork,
  siteConfig.social.arc,
  siteConfig.social.substack,
];

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: siteConfig.name,
    jobTitle: siteConfig.jobTitle,
    description: siteConfig.description,
    knowsLanguage: ["English"],
    mainEntityOfPage: siteConfig.siteUrl,
    url: siteConfig.siteUrl,
    image: absoluteUrl("/images/muhammad-ahsan-ali.webp"),
    hasCredential: [
      { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "MS Computer Science (Natural Language Processing)" },
      { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "BS Computer Science" },
    ],
    knowsAbout: [
      "Software architecture", "Software consulting", "Fractional CTO", "Technical co-founder alternative",
      "AI-built app rescue", "Production readiness", "Laravel upgrades", "SaaS scaling",
      "Technology strategy", "Engineering leadership",
      "SaaS architecture", "Multi-tenant systems", "Generative AI", "Large Language Models (LLM)",
      "Retrieval-Augmented Generation (RAG)", "Natural Language Processing (NLP)", "AI workflow automation",
      "n8n", "Python", "PHP", "Laravel", "Node.js", "React", "MySQL", "Redis", "AWS", "CI/CD",
      "Legacy system modernization", "Performance optimization", "E-commerce platforms",
    ],
    makesOffer: [
      ["Architecture and code review", "/services/saas-architecture"],
      ["Laravel upgrade", "/services/laravel-upgrade"],
      ["AI-built app rescue", "/services/ai-app-rescue"],
      ["SaaS architecture and scaling", "/services/saas-architecture"],
      ["Fractional CTO", "/services/fractional-cto"],
      ["Technical co-founder alternative", "/services/technical-founder-partner"],
      ["AI integration and RAG development", "/services/ai-integration"],
      ["Legacy PHP modernization", "/services/legacy-modernization"],
    ].map(([name, path]) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name, url: absoluteUrl(path) },
    })),
    subjectOf: [
      {
        "@type": "WebPage",
        name: "Responsible Artificial Intelligence Use in Software Teams",
        url: "https://techmagazine.io/qa/responsible-artificial-intelligence-use-in-software-teams/",
        publisher: { "@type": "Organization", name: "Tech Magazine", url: "https://techmagazine.io/" },
      },
      {
        "@type": "WebPage",
        name: "How Engineering Teams Turn Service Disruptions Into Better Practices",
        url: "https://ctosync.com/qa/how-engineering-teams-turn-service-disruptions-into-better-practices/",
        publisher: { "@type": "Organization", name: "CTO Sync", url: "https://ctosync.com/" },
      },
    ],
    sameAs: sameAs(),
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: `${siteConfig.name} | Software Architecture, Laravel & AI Consulting`,
    url: siteConfig.siteUrl,
    image: absoluteUrl("/og-image-v2.png"),
    description: siteConfig.description,
    founder: { "@id": PERSON_ID },
    areaServed: AREA_SERVED,
    serviceType: ["Software Architecture", "Laravel Upgrade", "AI-Built App Rescue", "SaaS Architecture", "AI & Automation", "Fractional CTO", "Technical Founder Partner", "Academic Mentorship"],
    sameAs: sameAs(),
  };
}

// Client reviews and their average. Use only on /about, where every rated review and the
// average are visible on the page.
export function reviewSchema() {
  const { value, count, reviews } = clientRating;
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: `${siteConfig.name} | Software Architecture, Laravel & AI Consulting`,
    url: siteConfig.siteUrl,
    aggregateRating: { "@type": "AggregateRating", ratingValue: value, bestRating: "5", worstRating: "1", ratingCount: count, reviewCount: count },
    review: reviews.map((t) => ({
      "@type": "Review",
      reviewRating: { "@type": "Rating", ratingValue: String(t.rating), bestRating: "5", worstRating: "1" },
      author: { "@type": "Person", name: `${t.role}, ${t.context}` },
      reviewBody: t.quote,
    })),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID,
    name: siteConfig.name,
    url: siteConfig.siteUrl,
    inLanguage: "en",
    publisher: { "@id": PERSON_ID },
  };
}

export function webPageSchema({ name, path, description, type = "WebPage" }) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    name,
    url: absoluteUrl(path),
    description,
    isPartOf: { "@id": SITE_ID },
    about: { "@id": PERSON_ID },
    inLanguage: "en",
    // Google's Profile page rich result requires mainEntity (the Person) on ProfilePage.
    ...(type === "ProfilePage" ? { mainEntity: (({ "@context": _c, mainEntityOfPage: _m, ...person }) => person)(personSchema()) } : {}),
  };
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleSchema({ headline, description, path, keywords = [], datePublished, dateModified, image = "/og-image-v2.png" }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    keywords: keywords.join(", "),
    image: absoluteUrl(image),
    author: { "@id": PERSON_ID, "@type": "Person", name: siteConfig.name, url: siteConfig.siteUrl },
    publisher: { "@id": PERSON_ID },
    mainEntityOfPage: absoluteUrl(path),
    inLanguage: "en",
    ...(datePublished && { datePublished }),
    ...(dateModified && { dateModified }),
  };
}

export { PERSON_ID, ORG_ID };
