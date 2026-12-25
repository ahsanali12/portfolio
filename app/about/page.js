import { LegacyMain } from "@/components/LegacyMain";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPageMain } from "@/lib/legacy-content";
import { buildMetadata, webPageSchema, breadcrumbSchema, reviewSchema } from "@/lib/seo";

const description =
  "Muhammad Ahsan Ali: software architect and consultant for SaaS, Laravel and AI. 12+ years, 100+ client projects, MS CS (NLP), led teams of 10-12.";

export const metadata = buildMetadata({
  title: "About: Software Architect & Consultant",
  description,
  path: "/about",
  keywords: ["about Muhammad Ahsan Ali", "software architect", "software consultant", "fractional CTO", "MS Computer Science NLP"],
});

export default function AboutPage() {
  const html = getPageMain("about.html");

  return (
    <>
      <JsonLd data={webPageSchema({ name: "About Muhammad Ahsan Ali", path: "/about", description, type: "AboutPage" })} />
      <JsonLd data={reviewSchema()} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <div className="min-h-screen pt-20">
        <LegacyMain html={html} />
      </div>
    </>
  );
}
