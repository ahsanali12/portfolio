import Link from "next/link";
import { siteConfig } from "@/config/site";
import { clientRating } from "@/lib/testimonials";

export function Footer() {
  return (
    <footer className="relative z-10 w-full py-24 bg-surface-container-lowest border-t border-outline-variant/20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="md:col-span-6">
          <div className="flex items-center gap-4 mb-8">
            <img
              alt="Muhammad Ahsan Ali Logo"
              className="w-10 h-10 object-contain"
              src="/images/logo-80.webp"
            width="80"
            height="80"
            />
            <div className="font-headline-md text-2xl text-on-surface">Muhammad Ahsan Ali</div>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-sm mb-8">
            Fractional CTO and software architect. I help founders decide what to build and what to fix,
            then lead the work through to production. 12+ years, 100+ client projects.
            MS Computer Science (NLP).
          </p>
          <Link href="/about#client-reviews" className="inline-flex items-center gap-2 text-sm text-on-surface-variant hover:text-secondary transition-all">
            <span className="material-symbols-outlined text-[20px] text-[#f5b301]" style={{ fontVariationSettings: "'FILL' 1" }} data-icon="star" aria-hidden="true" />
            <span><strong className="text-on-surface">{clientRating.value} out of 5</strong> average from {clientRating.count} client ratings</span>
          </Link>
        </div>

        <div className="md:col-span-6 flex flex-col md:items-end justify-between mt-12 md:mt-0">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-gutter gap-y-8 mb-12 md:mb-0 text-left md:text-right">
            <div className="space-y-2 md:space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">Navigation</p>
              <nav className="flex flex-col md:gap-2">
                <Link className="text-sm text-on-surface-variant hover:text-secondary transition-all py-3 md:py-0" href="/about">About</Link>
                <Link className="text-sm text-on-surface-variant hover:text-secondary transition-all py-3 md:py-0" href="/services">Services</Link>
                <Link className="text-sm text-on-surface-variant hover:text-secondary transition-all py-3 md:py-0" href="/case-studies">Case Studies</Link>
                <Link className="text-sm text-on-surface-variant hover:text-secondary transition-all py-3 md:py-0" href="/blog">Blog</Link>
                <Link className="text-sm text-on-surface-variant hover:text-secondary transition-all py-3 md:py-0" href="/research">Research</Link>
              </nav>
            </div>
            <div className="space-y-2 md:space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-secondary">Connect</p>
              <nav className="flex flex-col md:gap-2">
                <a className="text-sm text-on-surface-variant hover:text-secondary transition-all py-3 md:py-0" href={siteConfig.social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <a className="text-sm text-on-surface-variant hover:text-secondary transition-all py-3 md:py-0" href={siteConfig.social.github} target="_blank" rel="noreferrer">GitHub</a>
                <a className="text-sm text-on-surface-variant hover:text-secondary transition-all py-3 md:py-0" href={siteConfig.social.x} target="_blank" rel="noreferrer">X / Twitter</a>
              </nav>
            </div>
            <div className="space-y-2 md:space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-tertiary">More</p>
              <nav className="flex flex-col md:gap-2">
                <Link className="text-sm text-on-surface-variant hover:text-secondary transition-all py-3 md:py-0" href="/production-readiness-score">Free Readiness Check</Link>
                {siteConfig.newsletterUrl && (
                  <a className="text-sm text-on-surface-variant hover:text-secondary transition-all py-3 md:py-0" href={siteConfig.newsletterUrl} target="_blank" rel="noopener" data-newsletter-link="footer">Rescue Files (newsletter)</a>
                )}
                <Link className="text-sm text-on-surface-variant hover:text-secondary transition-all py-3 md:py-0" href="/mentorship">Mentorship</Link>
                <Link className="text-sm text-on-surface-variant hover:text-secondary transition-all py-3 md:py-0" href="/contact">Contact</Link>
                <Link className="text-sm text-on-surface-variant hover:text-secondary transition-all py-3 md:py-0" href="/privacy">Privacy</Link>
              </nav>
            </div>
          </div>
          <div className="font-body-md text-xs text-on-surface-variant opacity-60 text-center md:text-right mt-12 md:mt-0">
            &copy; {new Date().getFullYear()} Muhammad Ahsan Ali
          </div>
        </div>
      </div>
    </footer>
  );
}

