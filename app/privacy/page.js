import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata, webPageSchema, breadcrumbSchema } from "@/lib/seo";
import { siteConfig } from "@/config/site";

const description =
  "How I handle the code, access and data clients share during reviews and projects, plus what this website collects (analytics, Calendly, Substack).";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description,
  path: "/privacy",
});

const UPDATED = "December 22, 2026";

// Short promises shown at the top. Each one is covered in full below.
const glance = [
  { icon: "lock", title: "NDA on request", text: "Signed before you share anything." },
  { icon: "key", title: "Read-only by default", text: "Write access only when the work needs it." },
  { icon: "smart_toy", title: "No AI training", text: "Your code and data never train models." },
  { icon: "check_circle", title: "Deleted at the end", text: "Local copies removed, confirmed in writing." },
];

const sections = [
  {
    id: "who",
    icon: "engineering",
    h: "Who runs this site",
    p: [
      "This is the personal website of Muhammad Ahsan Ali, a software architect and consultant. I'm responsible for the data described here, both what this site collects and what clients share with me when we work together.",
    ],
  },
  {
    id: "client-data",
    icon: "verified_user",
    h: "Your code, access and data when we work together",
    p: [
      "Most of what a client shares with me isn't website data. It's source code, system access and sometimes production data. This is how I handle it.",
    ],
    list: [
      ["lock", "Confidentiality", "I'm happy to sign your NDA before you share anything. Your code, data, architecture, plans and the fact that we work together stay confidential, and I don't name clients in public without written permission."],
      ["key", "Least access", "Reviews and audits need read-only access: a repository invite, a read-only database user or a hosting viewer role. I ask for write or admin access only when the work needs it, and only for as long as it needs it."],
      ["verified_user", "Accounts in your name", "Access goes to accounts you control and can revoke at any time. Please don't send passwords or keys by email or chat. Invite me to the service, or use a password manager share or a one-time secret link."],
      ["database", "Production and personal data", "I work on copies, test data or masked data wherever possible. If I must touch real customer data, I take only what the task needs, don't download or keep copies longer than necessary, and never use it for anything else."],
      ["smart_toy", "AI tools", "I don't paste your code, data or documents into third-party AI tools without your agreement, and your data is never used to train models. If we agree to use an AI coding assistant, it's one with training on customer data turned off."],
      ["shield", "Where things are kept", "Working copies stay on my encrypted, password-protected devices and your own systems. I don't move your data into my own cloud storage unless we agree it."],
      ["check_circle", "When the work ends", "I hand back what belongs to you (code, documents, credentials I set up), you revoke my access, and I delete local copies of your code and data. I'll confirm in writing if you ask. Reports I wrote for you are yours."],
      ["warning", "If something goes wrong", "If I learn that anything you shared may have been exposed, I tell you promptly, with what I know, so you can act."],
    ],
  },
  {
    id: "website",
    icon: "analytics",
    h: "What this website collects",
    p: ["Very little. The site has no forms, no accounts and no comments. I don't sell or share personal data."],
    list: [
      ["analytics", "Analytics", "Google Analytics 4 (with IP anonymization) and Vercel Analytics measure visits: pages viewed, rough location (country/city level), device and browser, and how people arrive. I use this to see which pages are useful. Google Analytics sets cookies for this; Vercel Analytics doesn't use cookies."],
      ["calendar_today", "Booking a call", "\"Book a call\" buttons open Calendly, a separate service. When you book, Calendly collects your name, email and anything you choose to write, and shares it with me so I can meet you. Calendly's own privacy policy applies there. The links add labels showing which page you came from (for example utm_campaign=home), not personal data."],
      ["alternate_email", "Newsletter", "The Rescue Files sign-up is a Substack form. If you subscribe, Substack stores your email address and sends the newsletter. You can unsubscribe from any issue. Substack's privacy policy applies."],
      ["verified", "Readiness tool", "Your answers to the Production-Readiness Score stay in your browser and aren't sent to me or stored. If you copy the link to your report, your answers are encoded in that link (no name or email), so only people you share it with can open it."],
      ["deployed_code", "Hosting", "The site is hosted on Vercel, which keeps standard server logs (such as IP address and request time) for security and reliability."],
    ],
  },
  {
    id: "retention",
    icon: "schedule",
    h: "How long data is kept",
    p: [
      "Client code and data: until the engagement ends, then deleted as described above. Calls and messages about a project: only as long as they're useful for that work. Analytics data: the retention period set in Google Analytics and Vercel. Calendly and Substack keep your details until you ask for them to be deleted or you unsubscribe.",
    ],
  },
  {
    id: "rights",
    icon: "gavel",
    h: "Your choices and rights",
    p: [
      "Clients can ask at any time what I hold of theirs, and have it returned or deleted. If you need a data processing agreement (for example under UK or EU GDPR) because I'll touch personal data, I'm happy to sign one.",
      "Website visitors can block analytics cookies in the browser or with a tracker-blocking extension, and the site still works fully. Depending on where you live, you can ask to see, correct or delete personal data I hold about you, or object to how it's used. Message me and I'll respond within 30 days.",
    ],
  },
];

function Icon({ name, className = "" }) {
  return (
    <span className={`material-symbols-outlined ${className}`} aria-hidden="true">
      {name}
    </span>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ name: "Privacy Policy", path: "/privacy", description })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Privacy", path: "/privacy" }])} />

      <div className="min-h-screen pt-20 relative z-10 bg-gradient-mesh">
        {/* Hero */}
        <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto pt-16 pb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[9999px] border border-secondary/30 bg-secondary/10 text-secondary mb-6">
              <Icon name="shield" className="text-[16px]" />
              <span className="font-label-md text-label-md uppercase tracking-widest">Updated {UPDATED}</span>
            </div>
            <h1 className="font-headline-lg text-headline-lg-mobile md:text-display-lg text-on-surface mb-6 leading-tight tracking-tighter">
              Privacy <span className="text-secondary">Policy</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              How I protect the code, access and data you share during a review or project, and the little this website
              collects. Plain language, no small print.
            </p>
          </div>

          {/* At a glance */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {glance.map((g) => (
              <div key={g.title} className="glass-card rounded-2xl p-4 md:p-5">
                <Icon name={g.icon} className="text-primary text-[28px] mb-3" />
                <div className="font-label-md text-on-surface font-bold mb-1">{g.title}</div>
                <p className="font-body-md text-on-surface-variant text-sm leading-relaxed">{g.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Body: contents + sections */}
        <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto pb-section-gap">
          <nav aria-label="On this page" className="mb-12 border-y border-outline/15 py-4">
            <ol className="flex flex-wrap gap-2">
              {[...sections, { id: "contact", h: "Contact" }].map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[9999px] border border-outline/20 text-sm text-on-surface-variant hover:text-on-surface hover:border-primary/60 hover:bg-white/5 transition-colors"
                  >
                    <span className="text-primary/80">{String(i + 1).padStart(2, "0")}</span>
                    {s.h}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div>
            <article className="max-w-4xl">
              {sections.map((s, i) => (
                <section key={s.id} id={s.id} className="scroll-mt-28 mb-14">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="shrink-0 w-10 h-10 rounded-[9999px] bg-primary/10 border border-primary/30 flex items-center justify-center">
                      <Icon name={s.icon} className="text-primary text-[20px]" />
                    </span>
                    <h2 className="font-headline-md text-xl md:text-2xl text-on-surface">
                      <span className="text-on-surface-variant/60 mr-2">{String(i + 1).padStart(2, "0")}</span>
                      {s.h}
                    </h2>
                  </div>
                  {s.p.map((t) => (
                    <p key={t} className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed mb-4">
                      {t}
                    </p>
                  ))}
                  {s.list && (
                    <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                      {s.list.map(([icon, k, v]) => (
                        <div key={k} className="glass-card rounded-2xl p-5 md:p-6">
                          <dt className="flex items-center gap-2 font-bold text-on-surface mb-2">
                            <Icon name={icon} className="text-secondary text-[20px]" />
                            {k}
                          </dt>
                          <dd className="font-body-md text-on-surface-variant text-sm md:text-base leading-relaxed">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </section>
              ))}

              <section id="contact" className="scroll-mt-28">
                <div className="glass-card rounded-[2rem] p-6 md:p-10 border border-primary/20">
                  <div className="flex items-center gap-3 mb-3">
                    <Icon name="alternate_email" className="text-primary text-[24px]" />
                    <h2 className="font-headline-md text-xl md:text-2xl text-on-surface">Questions or requests?</h2>
                  </div>
                  <p className="font-body-lg text-body-lg text-on-surface-variant mb-6 max-w-2xl">
                    For privacy questions, an NDA or a data processing agreement, message me and I&apos;ll reply within 30 days,
                    usually much sooner.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href="/contact"
                      className="bg-primary text-on-primary px-6 py-3 rounded-xl font-label-md text-label-md font-bold inline-flex items-center justify-center gap-2 hover:scale-105 transition-all"
                    >
                      Contact page
                      <Icon name="arrow_forward" className="text-[18px]" />
                    </a>
                    <a
                      href={siteConfig.social.linkedin}
                      target="_blank"
                      rel="noopener"
                      className="border border-outline/30 text-on-surface px-6 py-3 rounded-xl font-label-md text-label-md font-bold inline-flex items-center justify-center gap-2 hover:bg-white/10 transition-all"
                    >
                      LinkedIn
                      <Icon name="arrow_outward" className="text-[18px]" />
                    </a>
                  </div>
                </div>
              </section>
            </article>
          </div>
        </div>
      </div>
    </>
  );
}
