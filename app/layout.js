import "./globals.css";
import { Geist, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from "@/components/seo/GoogleAnalytics";
import { BookingTracker } from "@/components/seo/BookingTracker";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { VisualEffects } from "@/components/layout/VisualEffects";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema, personSchema, websiteSchema } from "@/lib/seo";
import { siteConfig } from "@/config/site";

// Served from our own domain, with a size-matched fallback so text doesn't move when they load.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });

// Only the icons the site uses (keep sorted). Add a name here when a new icon is used.
const MATERIAL_ICONS =
  "account_balance_wallet,account_tree,add,alternate_email,analytics,architecture,arrow_forward,arrow_outward,article,auto_awesome,bolt,build,calendar_today,check_circle,chevron_right,clinical_notes,close,co_present,cycle,database,deployed_code,diversity_3,engineering,fact_check,flag,format_quote,gavel,group_remove,groups,hub,key,layers,lightbulb,lock,menu,military_tech,north_west,payments,psychology,query_stats,record_voice_over,rocket_launch,router,schedule,school,settings_suggest,share,shield,smart_toy,south_east,speed,star,support_agent,terminal,trending_down,trending_up,verified,verified_user,view_quilt,warning,workspace_premium";
const MATERIAL_SYMBOLS_URL = `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&icon_names=${MATERIAL_ICONS}&display=block`;

export const metadata = {
  title: { default: siteConfig.title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.siteUrl }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "technology",
  metadataBase: new URL(siteConfig.siteUrl),
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [{ url: "/og-image-v2.png", width: 1200, height: 630, alt: siteConfig.title }],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@devahsanali",
    images: ["/og-image-v2.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`dark overflow-x-hidden ${inter.variable} ${geist.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href={MATERIAL_SYMBOLS_URL}
          rel="stylesheet"
        />
      </head>
      <body className="font-body-md text-on-surface antialiased bg-surface-dim overflow-x-hidden">
        <JsonLd data={organizationSchema()} />
        <JsonLd data={personSchema()} />
        <JsonLd data={websiteSchema()} />
        <div id="stream-container" className="fixed inset-0 pointer-events-none overflow-hidden z-0" />
        <div
          className="floating-orb w-[600px] h-[600px] bg-primary top-[-10%] right-[-10%]"
          id="orb-1"
        />
        <div
          className="floating-orb w-[500px] h-[500px] bg-secondary bottom-[-10%] left-[-10%]"
          id="orb-2"
        />
        <VisualEffects />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-primary focus:text-on-primary"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="relative">{children}</main>
        <Footer />
        <Analytics />
        <GoogleAnalytics />
        <BookingTracker />
      </body>
    </html>
  );
}

