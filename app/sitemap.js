import { siteConfig } from "@/config/site";
import { routes } from "@/lib/page-dates";

export default function sitemap() {
  return routes.map((r) => ({
    url: `${siteConfig.siteUrl}${r.path || "/"}`,
    lastModified: r.lastModified,
    changeFrequency: "monthly",
    priority: r.priority,
  }));
}
