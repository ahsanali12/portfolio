import { LegacyMain } from "@/components/LegacyMain";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPageMain } from "@/lib/legacy-content";
import { buildMetadata, webPageSchema, breadcrumbSchema } from "@/lib/seo";

const description =
  "Notes from Muhammad Ahsan Ali, software architect and consultant (MS CS, NLP focus), on shipping LLM and RAG features that hold up in production.";

export const metadata = buildMetadata({
  title: "Writing on AI in Production, LLMs and Software Architecture",
  description,
  path: "/research",
  keywords: ["LLM in production", "RAG in production", "LLM process automation", "software architecture"],
});

export default function ResearchPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ name: "Writing on AI in Production", path: "/research", description, type: "CollectionPage" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Research", path: "/research" }])} />
      <div className="min-h-screen pt-20">
        <LegacyMain html={getPageMain("reeserach.html")} />
      </div>
    </>
  );
}
