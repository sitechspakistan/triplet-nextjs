// schema.org structured data (JSON-LD). Every page gets the organisation, the
// website and the page itself; breadcrumbs and FAQs are added where the page
// shows them. Only describe things visitors can see on the page.
import { SITE_URL, STUDIO } from "@/data/services/shared";

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const organization = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: "Creative Triplet",
  url: `${SITE_URL}/`,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/images/logo-square.png`, width: 600, height: 600 },
  image: `${SITE_URL}/images/share.jpg`,
  description: "Animated video studio making explainer, app demo, product and training videos.",
  foundingDate: "2016",
  email: STUDIO.email,
  telephone: STUDIO.phones[0].schema,
  address: { "@type": "PostalAddress", addressLocality: "Fort Worth", addressRegion: "TX", addressCountry: "US" },
  contactPoint: STUDIO.phones.map(({ schema }) => ({
    "@type": "ContactPoint",
    telephone: schema,
    contactType: "sales",
    areaServed: "Worldwide",
    availableLanguage: "English",
  })),
  sameAs: STUDIO.social.map(({ href }) => href),
};

const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: "Creative Triplet",
  publisher: { "@id": ORG_ID },
  inLanguage: "en-US",
};

/**
 * Graph for one page.
 *  - type:   "WebPage" or a more specific kind, e.g. "AboutPage"
 *  - crumbs: [{ name, path }] after Home, ending with this page
 *  - faq:    the [{ q, a }] shown on the page
 *  - extra:  more schema.org nodes; the first one is what the page is about
 */
export function pageSchema({ path, title, description, type = "WebPage", crumbs = [], faq, extra = [] }) {
  const url = `${SITE_URL}${path}`;
  const graph = [
    organization,
    website,
    {
      "@type": type,
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": extra[0]?.["@id"] ?? ORG_ID },
      ...(crumbs.length > 0 && { breadcrumb: { "@id": `${url}#breadcrumb` } }),
      inLanguage: "en-US",
    },
  ];

  if (crumbs.length > 0) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((crumb, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: crumb.name,
        item: `${SITE_URL}${crumb.path}`,
      })),
    });
  }

  if (faq) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faq.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": [...graph, ...extra] };
}

/** Graph for one of the four service pages. */
export function serviceSchema(page) {
  return pageSchema({
    ...page.seo,
    path: page.path,
    crumbs: [
      { name: "Services", path: "/services" },
      { name: page.name, path: page.path },
    ],
    faq: page.faq.items,
    extra: [
      {
        "@type": "Service",
        "@id": `${SITE_URL}${page.path}#service`,
        name: page.name,
        serviceType: page.name,
        description: page.seo.description,
        provider: { "@id": ORG_ID },
        areaServed: "Worldwide",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: page.name,
          itemListElement: page.types.items.map(({ title, text }) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: title, description: text },
          })),
        },
      },
    ],
  });
}

/** The list of services, for the /services page. */
export function serviceListSchema(links) {
  return {
    "@type": "ItemList",
    "@id": `${SITE_URL}/services#list`,
    name: "Animated video production services",
    itemListElement: links.map(({ label, href }, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: label,
      url: `${SITE_URL}${href}`,
    })),
  };
}

/** Single video and monthly plan prices, for the pricing page. */
export function pricingSchema({ path, description, plans, singlePrice }) {
  const offer = (name, text, price) => ({
    "@type": "Offer",
    name,
    description: text,
    price,
    priceCurrency: "USD",
    url: `${SITE_URL}${path}`,
  });

  return {
    "@type": "Service",
    "@id": `${SITE_URL}${path}#service`,
    name: "Explainer video production",
    serviceType: "Explainer video production",
    description,
    provider: { "@id": ORG_ID },
    areaServed: "Worldwide",
    offers: [
      offer("Single video", "One explainer video", singlePrice),
      ...plans.map(({ name, summary, price }) => ({
        ...offer(`${name} plan`, summary, price),
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price,
          priceCurrency: "USD",
          unitText: "month",
        },
      })),
    ],
  };
}

/** Renders JSON-LD safely (escapes "<" so the payload can't close the script tag). */
export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
