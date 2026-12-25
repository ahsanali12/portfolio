import { LegacyMain } from "@/components/LegacyMain";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPageMain } from "@/lib/legacy-content";
import { buildMetadata, webPageSchema, breadcrumbSchema } from "@/lib/seo";
import { faqSchema, researchFaq } from "@/lib/faq";

const description =
  "Seven checks before an AI feature goes live: answer quality, data protection, wrong answers, cost and monitoring. By a software architect who ships RAG.";

export const metadata = buildMetadata({
  title: "Is Your AI Feature Ready for Production? 7 Checks",
  description,
  path: "/research",
  keywords: ["AI production readiness", "AI feature launch checklist", "LLM evaluation before production", "RAG in production"],
});

export default function ResearchPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ name: "Is Your AI Feature Ready for Production?", path: "/research", description })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Research", path: "/research" }])} />
      <JsonLd data={faqSchema(researchFaq)} />
      <div className="min-h-screen pt-20">
        <LegacyMain html={getPageMain("reeserach.html")} />
      </div>
    </>
  );
}
