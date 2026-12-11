import { siteConfig } from "@/config/site";

// Rescue Files (Substack) sign-up. Renders nothing until siteConfig.newsletterUrl is set,
// so it can ship before the publication exists.
export function NewsletterSignup({ placement = "page", compact = false }) {
  const url = siteConfig.newsletterUrl;
  if (!url) return null;
  const base = url.replace(/\/$/, "");
  return (
    <div className={`glass-card rounded-[2rem] ${compact ? "p-6" : "p-6 md:p-10"} text-center`} data-newsletter={placement}>
      <h2 className="font-headline-md text-xl md:text-2xl text-on-surface mb-2">Rescue Files</h2>
      <p className="font-body-md text-on-surface-variant max-w-xl mx-auto mb-6">
        One real production fix a week, from apps I&apos;ve worked on. Free, unsubscribe anytime.
      </p>
      <iframe
        src={`${base}/embed`}
        title="Subscribe to Rescue Files"
        width="100%"
        height="150"
        loading="lazy"
        className="mx-auto max-w-lg w-full rounded-xl bg-white"
        style={{ border: "1px solid rgba(255,255,255,0.1)" }}
      />
      <a
        href={base}
        target="_blank"
        rel="noopener"
        data-newsletter-link={placement}
        className="inline-block mt-4 text-primary font-label-md text-label-md font-bold hover:underline"
      >
        Read past issues
      </a>
    </div>
  );
}
