"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";

const navItems = [
  { href: siteConfig.paths.about, label: "About" },
  { href: siteConfig.paths.services, label: "Services" },
  { href: siteConfig.paths.caseStudies, label: "Case Studies" },
  { href: siteConfig.paths.blog, label: "Blog" },
  { href: siteConfig.paths.research, label: "Research" },
  { href: siteConfig.paths.mentorship, label: "Mentorship" },
  { href: siteConfig.paths.contact, label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // The floating mobile "Book a Call" button stays hidden over the hero, where it
  // used to cover the page's own main button, and appears once the visitor scrolls past it.
  const [showFloating, setShowFloating] = useState(false);
  useEffect(() => {
    const update = () => setShowFloating(window.scrollY > window.innerHeight * 0.8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
    <header className="fixed top-0 w-full z-50 bg-surface/60 backdrop-blur-md border-b border-white/10 shadow-sm">
      <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop h-20 max-w-container-max mx-auto">
        <Link href="/" className="flex items-center gap-3">
          <img
            alt="Muhammad Ahsan Ali Logo"
            className="w-8 h-8 md:w-10 md:h-10 object-contain"
            src="/images/logo-80.webp"
            width="80"
            height="80"
          />
          <span className="font-headline-md text-[20px] md:text-headline-md font-bold text-on-surface tracking-tighter whitespace-nowrap">
            Muhammad Ahsan Ali
          </span>
        </Link>

        <nav className="hidden xl:flex items-center gap-gutter">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-label-md text-label-md transition-colors ${
                  active
                    ? "text-primary font-bold border-b-2 border-primary pb-0.5"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden xl:flex">
          <a
            href={siteConfig.calendlyUrl}
            target="_blank"
            rel="noreferrer"
            className="bg-primary-container text-on-primary-container px-6 py-2.5 rounded-xl font-label-md text-label-md font-bold hover:scale-95 transition-all duration-300"
          >
            Book a Call
          </a>
        </div>

        <button
          className="xl:hidden text-on-surface w-11 h-11 flex items-center justify-center"
          aria-label="Toggle navigation"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="material-symbols-outlined" data-icon={open ? "close" : "menu"} aria-hidden="true" />
        </button>

      </div>

      <div className={`${open ? "block" : "hidden"} xl:hidden bg-surface/95 backdrop-blur-md border-b border-white/10 px-margin-mobile py-4`}>
        <nav className="flex flex-col gap-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors py-2"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={siteConfig.calendlyUrl}
            target="_blank"
            rel="noreferrer"
            data-cta="menu"
            className="bg-primary-container text-on-primary-container px-6 py-2.5 rounded-xl font-label-md text-label-md font-bold text-center mt-2"
          >
            Book a Call
          </a>
        </nav>
      </div>
    </header>
      <a
        href={siteConfig.calendlyUrl}
        target="_blank"
        rel="noreferrer"
        data-cta="floating"
        aria-hidden={!showFloating}
        tabIndex={showFloating ? 0 : -1}
        className={`xl:hidden fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 bg-primary text-on-primary px-5 py-3 rounded-xl font-label-md text-label-md font-bold shadow-[0_0_20px_rgba(173,198,255,0.4)] transition-all duration-300 ${
          showFloating ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <span className="material-symbols-outlined text-[18px]" data-icon="calendar_today" aria-hidden="true" />
        Book a Call
      </a>
    </>
  );
}

