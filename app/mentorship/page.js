import { LegacyMain } from "@/components/LegacyMain";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPageMain } from "@/lib/legacy-content";
import { buildMetadata, webPageSchema, breadcrumbSchema } from "@/lib/seo";
import { faqSchema, mentorshipFaq } from "@/lib/faq";

const description =
  "Software engineering mentorship from a working software architect: seven skills engineers need for production work, and practical ways to build each one.";

export const metadata = buildMetadata({
  title: "Software Engineering Mentorship: 7 Skills for Production",
  description,
  path: "/mentorship",
  keywords: ["software engineering mentorship", "software engineering skills beyond coding", "computer science final year project advice", "senior developer to tech lead"],
});

export default function MentorshipPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ name: "Mentorship", path: "/mentorship", description })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Mentorship", path: "/mentorship" }])} />
      <JsonLd data={faqSchema(mentorshipFaq)} />
      <div className="min-h-screen pt-20">
        <LegacyMain html={getPageMain("mentorship.html")} />
      </div>
    </>
  );
}
