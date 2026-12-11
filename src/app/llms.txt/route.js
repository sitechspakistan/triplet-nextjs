// /llms.txt: a short plain-text guide to the site for AI assistants
// (see llmstxt.org). Built from the same content as the pages.
import about from "@/data/about";
import processPage from "@/data/process";
import quotePage from "@/data/quote";
import reviewsPage from "@/data/reviews";
import { SERVICE_PAGES, SITE_URL, STUDIO } from "@/data/services";
import overview from "@/data/services/overview";
import workPage from "@/data/work";

export const dynamic = "force-static";

const link = (label, path, text) => `- [${label}](${SITE_URL}${path}): ${text}`;

export function GET() {
  const body = `# Creative Triplet

> ${about.seo.description}

- Location: ${STUDIO.city}
- Typical turnaround: 3 to 4 weeks

## Services

${link("All services", "/services", overview.seo.description)}
${Object.values(SERVICE_PAGES)
  .map((page) => link(page.name, page.path, page.seo.description))
  .join("\n")}

## Company

${link("Work", "/work", workPage.seo.description)}
${link("Process", "/process", processPage.seo.description)}
${link("About us", "/about-us", about.seo.description)}
${link("Reviews", "/reviews", reviewsPage.seo.description)}

## Get in touch

${link("Get a quote", "/get-a-quote", quotePage.seo.description)}
${link("Book a meeting", "/book-a-meeting", "Pick a time for a free call with the team.")}

## Common questions

${overview.faq.items.map(({ q, a }) => `### ${q}\n\n${a}`).join("\n\n")}

## Profiles

${STUDIO.social.map(({ label, href }) => `- [${label}](${href})`).join("\n")}
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
