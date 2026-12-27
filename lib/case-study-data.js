export const caseStudies = {
  "platform-modernization": {
    file: "platform-modernization.html",
    title: "Case Study: Legacy E-commerce Modernization for ~1M Users",
    description:
      "Modernizing a legacy PHP e-commerce, CRM and marketing platform for ~1M users: ~60% faster load times and ~$6,000/month lower server costs.",
    path: "/case-studies/platform-modernization",
    datePublished: "2026-06-08",
    dateModified: "2026-12-27",
    keywords: ["legacy PHP modernization", "e-commerce performance optimization", "server cost reduction", "CI/CD", "MySQL optimization"],
    faq: [
      { q: "Did the store go offline during the upgrade?", a: "No. The framework, PHP and MySQL were upgraded as separate steps while the store kept selling." },
      { q: "How long did the modernization take?", a: "It shipped in stages rather than as one release. I was in the role for 18 months, and that time also covered the new sales features." },
      { q: "Where did the server savings come from?", a: "From making the platform do less work per request: faster queries, heavy processes moved into background jobs, and infrastructure improvements. Together they cut the bill by about $6,000 a month." },
      { q: "Would the same approach work for a Laravel app?", a: "Yes. The order is the same: safe releases first, then upgrades one version at a time, then the slowest queries and heavy jobs." },
    ],
  },
  "saas-scaling": {
    file: "saas-scaling.html",
    title: "Case Study: AI Workflows on a Multi-Vendor SaaS Platform",
    description:
      "Leading a US multi-vendor SaaS platform with thousands of users: multi-vendor architecture, an AI workflow system and continuous scaling.",
    path: "/case-studies/saas-scaling",
    datePublished: "2026-06-08",
    dateModified: "2026-12-25",
    keywords: ["multi-vendor SaaS", "multi-tenant architecture", "AI workflow automation", "SaaS scaling"],
    faq: [
      { q: "Is this platform live?", a: "Yes. It's in use by vendors and their clients in the US, and I'm still leading development." },
      { q: "What do the AI workflows do?", a: "They automate repeated vendor and client processes inside the product, so people spend less time on manual steps." },
      { q: "Can AI workflows be added to an existing SaaS product?", a: "Usually, yes. Start with one repeated task that already costs people time, connect the AI to it through your own application rules, and measure the result before adding more." },
    ],
  },
  "gen-ai": {
    file: "gen-ai.html",
    title: "Case Study: RAG-Based Generative AI Customer Support Engine",
    description:
      "A RAG-based generative AI support assistant for a FinTech startup: 85% of tier-1 queries handled with 92% customer satisfaction and PII guardrails.",
    path: "/case-studies/gen-ai",
    datePublished: "2026-06-08",
    dateModified: "2026-12-25",
    keywords: ["RAG", "retrieval-augmented generation", "generative AI chatbot", "LLM customer support", "GPT-4o", "LangChain", "vector database"],
    faq: [
      { q: "Does the assistant replace the support team?", a: "No. It handles about 85% of tier-1 queries. The rest, including anything that needs judgment, goes to people." },
      { q: "How is customer data protected?", a: "Personal data is masked before anything reaches the model, and guardrails keep answers inside approved topics." },
      { q: "Can this be built with a different model?", a: "Yes. Retrieval, masking and live data checks sit around the model, so the model itself can be changed and tested against the same questions." },
      { q: "What do you need before building a RAG assistant?", a: "Up-to-date documents, access to the systems that hold live answers, and a list of real customer questions to test against." },
    ],
  },
};
