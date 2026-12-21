import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata, webPageSchema, breadcrumbSchema } from "@/lib/seo";
import { siteConfig } from "@/config/site";

const description =
  "What this site collects and why: Google Analytics, Vercel Analytics, Calendly and Substack. No forms, no accounts, and the readiness tool stores nothing.";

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
      "This is the personal website of Muhammad Ahsan Ali, a software architect and consultant. I'm responsible for the data described here.",
    ],
  },
  {
    h: "What I collect",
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
      "Analytics data is kept for the retention period set in Google Analytics and Vercel. Calendly and Substack keep your details until you ask for them to be deleted or you unsubscribe. If we've talked about a project, I keep our messages only as long as they're useful for that work.",
    ],
  },
  {
    h: "Your choices and rights",
    p: [
      "You can block analytics cookies in your browser or with a tracker-blocking extension, and the site still works fully. Depending on where you live (for example the UK or EU under GDPR), you can ask to see, correct or delete personal data I hold about you, or object to how it's used. Message me and I'll respond within 30 days.",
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
