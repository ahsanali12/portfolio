import { LegacyMain } from "@/components/LegacyMain";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPageMain } from "@/lib/legacy-content";
import { buildMetadata, webPageSchema, breadcrumbSchema } from "@/lib/seo";
import { contactFaq, faqSchema } from "@/lib/faq";

const description =
  "Book a free 30-minute call with Muhammad Ahsan Ali for fractional CTO support, an architecture review, technical due diligence or AI integration.";

export const metadata = buildMetadata({
  title: "Contact: Book a Free 30-Minute Call",
  description,
  path: "/contact",
  keywords: ["hire fractional CTO", "book AI consultation", "architecture review", "technical due diligence"],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ name: "Contact Muhammad Ahsan Ali", path: "/contact", description, type: "ContactPage" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <JsonLd data={faqSchema(contactFaq)} />
      <div className="min-h-screen pt-20">
        <LegacyMain html={getPageMain("contact.html")} />
      </div>
    </>
  );
}
