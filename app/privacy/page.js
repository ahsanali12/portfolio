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

const sections = [
  {
    h: "Who runs this site",
    p: [
      "This is the personal website of Muhammad Ahsan Ali, a software architect and consultant. I'm responsible for the data described here, both what this site collects and what clients share with me when we work together.",
    ],
  },
  {
    h: "Your code, access and data when we work together",
    p: [
      "Most of what a client shares with me isn't website data. It's source code, system access and sometimes production data. This is how I handle it.",
    ],
    list: [
      ["Confidentiality", "I'm happy to sign your NDA before you share anything. Your code, data, architecture, plans and the fact that we work together stay confidential, and I don't name clients in public without written permission."],
      ["Least access", "Reviews and audits need read-only access: a repository invite, a read-only database user or a hosting viewer role. I ask for write or admin access only when the work needs it, and only for as long as it needs it."],
      ["Accounts in your name", "Access goes to accounts you control and can revoke at any time. Please don't send passwords or keys by email or chat. Invite me to the service, or use a password manager share or a one-time secret link."],
      ["Production and personal data", "I work on copies, test data or masked data wherever possible. If I must touch real customer data, I take only what the task needs, don't download or keep copies longer than necessary, and never use it for anything else."],
      ["AI tools", "I don't paste your code, data or documents into third-party AI tools without your agreement, and your data is never used to train models. If we agree to use an AI coding assistant, it's one with training on customer data turned off."],
      ["Where things are kept", "Working copies stay on my encrypted, password-protected devices and your own systems. I don't move your data into my own cloud storage unless we agree it."],
      ["When the work ends", "I hand back what belongs to you (code, documents, credentials I set up), you revoke my access, and I delete local copies of your code and data. I'll confirm in writing if you ask. Reports I wrote for you are yours."],
      ["If something goes wrong", "If I learn that anything you shared may have been exposed, I tell you promptly, with what I know, so you can act."],
    ],
  },
  {
    h: "What this website collects",
    p: [
      "Very little. The site has no forms, no accounts and no comments. I don't sell or share personal data.",
    ],
    list: [
      ["Analytics", "Google Analytics 4 (with IP anonymization) and Vercel Analytics measure visits: pages viewed, rough location (country/city level), device and browser, and how people arrive. I use this to see which pages are useful. Google Analytics sets cookies for this; Vercel Analytics doesn't use cookies."],
      ["Booking a call", "\"Book a call\" buttons open Calendly, a separate service. When you book, Calendly collects your name, email and anything you choose to write, and shares it with me so I can meet you. Calendly's own privacy policy applies there. The links add labels showing which page you came from (for example utm_campaign=home), not personal data."],
      ["Newsletter", "The Rescue Files sign-up is a Substack form. If you subscribe, Substack stores your email address and sends the newsletter. You can unsubscribe from any issue. Substack's privacy policy applies."],
      ["Readiness tool", "Your answers to the Production-Readiness Score stay in your browser and aren't sent to me or stored. If you copy the link to your report, your answers are encoded in that link (no name or email), so only people you share it with can open it."],
      ["Hosting", "The site is hosted on Vercel, which keeps standard server logs (such as IP address and request time) for security and reliability."],
    ],
  },
  {
    h: "How long data is kept",
    p: [
      "Client code and data: until the engagement ends, then deleted as described above. Calls and messages about a project: only as long as they're useful for that work. Analytics data: the retention period set in Google Analytics and Vercel. Calendly and Substack keep your details until you ask for them to be deleted or you unsubscribe.",
    ],
  },
  {
    h: "Your choices and rights",
    p: [
      "Clients can ask at any time what I hold of theirs, and have it returned or deleted. If you need a data processing agreement (for example under UK or EU GDPR) because I'll touch personal data, I'm happy to sign one.",
      "Website visitors can block analytics cookies in the browser or with a tracker-blocking extension, and the site still works fully. Depending on where you live, you can ask to see, correct or delete personal data I hold about you, or object to how it's used. Message me and I'll respond within 30 days.",
    ],
  },
  {
    h: "Contact",
    p: [
      "For privacy questions or requests, message me on LinkedIn, or use the contact page.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ name: "Privacy Policy", path: "/privacy", description })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Privacy", path: "/privacy" }])} />
      <div className="min-h-screen pt-20">
        <main className="relative z-10 px-margin-mobile md:px-margin-desktop max-w-3xl mx-auto pt-16 pb-section-gap">
          <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-4 leading-tight tracking-tighter">
            Privacy Policy
          </h1>
          <p className="font-label-md text-label-md text-on-surface-variant mb-12">Last updated {UPDATED}</p>
          {sections.map((s) => (
            <section key={s.h} className="mb-10">
              <h2 className="font-headline-md text-2xl text-on-surface mb-4">{s.h}</h2>
              {s.p.map((t) => (
                <p key={t} className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed mb-4">
                  {t}
                </p>
              ))}
              {s.list && (
                <dl className="space-y-5 mt-6">
                  {s.list.map(([k, v]) => (
                    <div key={k} className="glass-card rounded-2xl p-6">
                      <dt className="font-bold text-on-surface mb-2">{k}</dt>
                      <dd className="font-body-md text-on-surface-variant leading-relaxed">{v}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {s.h === "Contact" && (
                <p className="font-body-lg text-body-lg">
                  <a href={siteConfig.social.linkedin} target="_blank" rel="noopener" className="text-primary font-bold hover:underline">
                    LinkedIn
                  </a>
                  <span className="text-on-surface-variant"> · </span>
                  <a href="/contact" className="text-primary font-bold hover:underline">
                    Contact page
                  </a>
                </p>
              )}
            </section>
          ))}
        </main>
      </div>
    </>
  );
}
