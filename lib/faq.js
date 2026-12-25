// Visible FAQ content + FAQPage structured data. Answers use only verified facts.
// Keep answers short (40-70 words): answer engines quote them directly.

export const homeFaq = [
  {
    q: "What does a fractional CTO do?",
    a: "A fractional CTO gives you senior technical leadership part-time: technology strategy, architecture decisions, hiring and team process, delivery ownership and reporting to founders or the board. You get CTO-level judgment without the cost of a full-time executive, which suits startups and growing companies that need direction more than another developer.",
  },
  {
    q: "When does a startup need a fractional CTO?",
    a: "Usually when the product is growing faster than the team's experience: the app slows down or crashes under real users, releases keep breaking things, cloud costs climb, an investor wants technical due diligence, or a non-technical founder needs someone to own technology decisions and hiring.",
  },
  {
    q: "What is the difference between a fractional CTO and a full-time CTO?",
    a: "A full-time CTO is a permanent executive hire. A fractional CTO works part-time across a defined scope, starts in days instead of months, and costs a fraction of a full-time salary and equity. Many companies use a fractional CTO until they are ready to hire full-time, and the fractional CTO often helps hire that person.",
  },
  {
    q: "Can you add AI features like a RAG chatbot to an existing product?",
    a: "Yes. I design and ship LLM and RAG systems inside existing products, grounded in your own documents and data, with guardrails for sensitive information. One RAG-based support assistant I built for a FinTech startup handles around 85% of tier-1 queries with about 92% customer satisfaction.",
  },
  {
    q: "Can you modernize a legacy PHP or Laravel application without downtime?",
    a: "Yes. I upgrade frameworks, PHP and MySQL in stages while the business keeps running, fix slow queries, move heavy work into background jobs and set up CI/CD. On a legacy e-commerce platform serving around a million users, this cut load times by about 60% and server costs by about $6,000 a month.",
  },
  {
    q: "Do you work with US companies remotely?",
    a: "Yes. I work remotely with teams in the US, Australia and the UAE, with working hours that overlap US business hours. Every engagement starts with a free 30-minute call to understand your product and decide whether working together makes sense.",
  },
];

export const servicesFaq = [
  {
    q: "How does a fractional CTO engagement work?",
    a: "We start with a free 30-minute call, then agree a scope: the outcomes you need, how many days per week, and how we report progress. Engagements are usually a monthly retainer. I join your team's tools and meetings, own the technical roadmap and decisions, and report to the founders.",
  },
  {
    q: "How much does a fractional CTO cost?",
    a: "It depends on scope and time commitment, typically a fixed monthly retainer based on days per week. It costs far less than a full-time CTO's salary and equity. Book a free 30-minute call and you will get a clear, fixed quote for your situation.",
  },
  {
    q: "What does an AI integration project include?",
    a: "Use-case selection, data preparation, retrieval (RAG) or workflow design, the LLM integration itself, guardrails for privacy and safety, testing against real questions, and monitoring after launch. Where it saves time, I also automate business processes with n8n and Python.",
  },
  {
    q: "Which technologies do you work with?",
    a: "PHP, Laravel, CodeIgniter, Node.js, Python, React, MySQL, Redis, AWS, DigitalOcean, Docker, CI/CD, REST APIs and n8n, plus LLMs, RAG and NLP for AI work.",
  },
  {
    q: "Can you help a non-technical founder build an MVP?",
    a: "Yes. As a technical founder partner I help scope the MVP, choose the stack, hire and lead the first developers, and validate the product with real users, so the first version is built to grow instead of being rewritten later.",
  },
  {
    q: "Do you sign NDAs?",
    a: "Yes. Client names and details stay private. That is why the case studies on this site describe each client by industry and region instead of naming them.",
  },
];

export function faqSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      // Plain text in the schema: [text](url) becomes text.
      acceptedAnswer: { "@type": "Answer", text: i.a.replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1") },
    })),
  };
}

export const researchFaq = [
  { q: "How do you know if an AI feature is ready for production?", a: "When it passes a fixed set of real customer questions, handles the ones it should refuse, protects personal data, has a clear path to a person, and has a known cost per request. If any of these is a guess, it's still a demo." },
  { q: "Why do AI features work in a demo but fail with customers?", a: "A demo uses clean data and questions the team already knows. Customers bring unclear questions, old records, unusual cases and heavy traffic. Test with real questions and real load before launch, not after." },
  { q: "How many test questions do you need?", a: "There's no fixed standard. For a support assistant, I'd start with 100 to 200 real questions covering the most common, the riskiest and the ones it should refuse. Then add every failure you find after launch." },
  { q: "What accuracy should an AI assistant reach before launch?", a: "It depends on what a wrong answer costs. Compare it with how your team performs today, and set a stricter target where money, health or legal advice is involved. For risky questions, handing over to a person matters more than a higher score." },
  { q: "Do we need these checks if we use a well-known AI model?", a: "Yes. The provider tests the model. You're responsible for your prompts, your data, who can see what, and what the AI is allowed to do in your product." },
  { q: "Who should approve an AI launch?", a: "One person who owns the business result, with input from engineering, security and the team that handles customer complaints. If nobody owns the result, nobody will notice when quality drops." },
  { q: "Can you review our AI feature before launch?", a: "Yes. I check quality, data access, cost, failure handling and monitoring, then give you a ranked list of what to fix first. It starts with a free 30-minute call." },
];

export const mentorshipFaq = [
  { q: "What skills do software engineers need beyond coding?", a: "Reading existing code, designing data, testing, releasing safely, security, performance and explaining decisions. Most professional work means changing a system someone else built, so these matter as much as writing new code." },
  { q: "What makes a good computer science final-year project?", a: "One that solves a real problem for a real user and is running online. Add login, access control, tests, realistic data and a short note explaining your main technical decisions. A small finished product is stronger than a large unfinished one." },
  { q: "What should software engineers learn now that AI writes code?", a: "Judgment. AI can produce code quickly, but someone still has to decide what to build, check that it's correct and secure, and take responsibility when it fails. Learn system design, testing and security, and never ship code you can't explain." },
  { q: "How does a senior developer become a technical lead?", a: "By owning results, not just tasks. Lead one release from plan to production, write down the trade-offs, review other people's work and explain technical risk to non-technical people. The title usually follows the responsibility." },
  { q: "How can I get mentorship or feedback on my work?", a: "Message me on LinkedIn with your goal, what you're building and where you're stuck. A specific question or a link to your project gets a far more useful answer than a general request." },
  { q: "Can universities work with you?", a: "Yes. I teach undergraduate computer science as visiting faculty, and I can help with project reviews and practical input on the curriculum. Contact me on LinkedIn with the course and what you need." },
];

export const contactFaq = [
  { q: "Is the first call really free?", a: "Yes. It's 30 minutes, with no charge and no obligation. The aim is to work out what your product needs and whether I'm the right person to help." },
  { q: "What should I prepare for the call?", a: "Know the result you want, the biggest problem today and any deadline, such as a launch, pilot or raise. A link to the product helps, but you don't need documents or code access." },
  { q: "Will you sign an NDA?", a: "Yes, before you share anything confidential. Client names stay private, and I work through accounts you control and can revoke." },
  { q: "Do you work with teams in other time zones?", a: "Yes. I work remotely with teams in the US and Canada, the UK and Europe, the Gulf and Australia, with calls scheduled to overlap your working hours." },
  { q: "How quickly will I know the cost?", a: "Fixed-price reviews have their price ranges on the service pages. For larger work, I agree the scope with you first and then give a fixed quote, so you know the cost before anything starts." },
  { q: "Can I write instead of booking a call?", a: "Yes. Message me on LinkedIn with what the product does, what's going wrong and what you need to decide." },
];
