import appDemo from "./app-demo";
import explainer from "./explainer";
import product from "./product";
import training from "./training";
import { PROCESS, RESULTS, SERVICE_LINKS, WHY } from "./shared";

export * from "./shared";

/** Full content for one service page, with the shared sections filled in. */
function build(page) {
  return {
    ...page,
    path: `/services/${page.slug}`,
    why: page.why ?? WHY,
    process: page.process ?? PROCESS,
    cases: { ...page.cases, results: page.cases.results.map((key) => RESULTS[key]) },
    related: SERVICE_LINKS.filter((link) => link.slug !== page.slug),
  };
}

export const SERVICE_PAGES = Object.fromEntries(
  [explainer, appDemo, product, training].map((page) => [page.slug, build(page)])
);
