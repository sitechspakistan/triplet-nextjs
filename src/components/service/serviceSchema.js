import { SITE_URL, STUDIO } from "@/data/services";

const ORG_ID = `${SITE_URL}/#organization`;

/** schema.org graph for a service page: organisation, page, breadcrumbs, service and FAQ. */
export function serviceSchema(page) {
  const url = `${SITE_URL}${page.path}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: "Creative Triplet",
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/images/home/logo.png`,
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
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: page.seo.title,
        description: page.seo.description,
        about: { "@id": `${url}#service` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { name: "Home", item: `${SITE_URL}/` },
          { name: "Services", item: `${SITE_URL}/services` },
          { name: page.name, item: url },
        ].map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })),
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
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
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: page.faq.items.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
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
