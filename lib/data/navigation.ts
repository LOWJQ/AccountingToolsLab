import { guides } from "./guides";
import { navTools } from "./tools";
import type { NavigationMenus } from "@/types/navigation";

// Project the catalogs on the server. The header only needs labels, links and
// menu descriptions, not every guide's dates or every tool's SEO metadata.
export const navigationMenus: NavigationMenus = {
  tools: {
    eyebrow: "Tools",
    title: "Accounting tools",
    summary: "Open the calculators and checkers people use most for everyday accounting work.",
    items: navTools.map(tool => ({
      label: tool.menuTitle ?? tool.name,
      href: tool.href,
      description: tool.menuDescription
    })),
    viewAllHref: "/tools",
    viewAllLabel: "View all tools"
  },
  guides: {
    eyebrow: "Guides",
    title: "Accounting guides",
    summary: "Browse practical walkthroughs for invoices, bookkeeping, SST, and accounting basics.",
    items: guides.filter(guide => guide.status === "available").map(guide => ({
      label: guide.menuTitle ?? guide.title,
      href: guide.href,
      description: guide.menuDescription
    })),
    viewAllHref: "/guides",
    viewAllLabel: "View all guides"
  }
};
