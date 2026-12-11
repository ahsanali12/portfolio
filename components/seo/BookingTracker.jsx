"use client";

import { useEffect } from "react";

// Booking attribution. On every click of a Calendly link (header, floating button,
// page CTAs, legacy HTML), tag the link with UTM parameters naming the page and the
// button's position, and send a GA4 "book_call_click" event. Calendly stores the UTM
// values on the booking, so each call can be traced back to the page that produced it.
function positionOf(a) {
  if (a.dataset.cta) return a.dataset.cta;
  if (a.closest("header")) return "header";
  if (a.closest("footer")) return "footer";
  return "page";
}

function pageSlug(pathname) {
  return pathname === "/" ? "home" : pathname.replace(/^\/|\/$/g, "").replace(/\//g, "-");
}

// Button label without Material icon names (e.g. "calendar_today").
function ctaText(a) {
  const copy = a.cloneNode(true);
  copy.querySelectorAll(".material-symbols-outlined").forEach((i) => i.remove());
  return (copy.textContent || "").replace(/\s+/g, " ").trim().slice(0, 60);
}

function tag(a, track) {
  let url;
  try {
    url = new URL(a.href);
  } catch {
    return;
  }
  if (!url.hostname.endsWith("calendly.com")) return;
  const page = pageSlug(window.location.pathname);
  const position = positionOf(a);
  url.searchParams.set("utm_source", "website");
  url.searchParams.set("utm_medium", position);
  url.searchParams.set("utm_campaign", page);
  a.href = url.toString();
  if (track && typeof window.gtag === "function") {
    window.gtag("event", "book_call_click", {
      page_path: window.location.pathname,
      cta_position: position,
      cta_text: ctaText(a),
    });
  }
}

export function BookingTracker() {
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest('a[href*="calendly.com"]');
      if (a) tag(a, true);
      const n = e.target.closest && e.target.closest("a[data-newsletter-link]");
      if (n && typeof window.gtag === "function") {
        window.gtag("event", "newsletter_click", { page_path: window.location.pathname, placement: n.dataset.newsletterLink });
      }
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, []);
  return null;
}
