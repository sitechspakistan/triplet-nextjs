import Script from "next/script";

const GTM_ID = "GTM-PXF256NP";

// Only count real visitors: not local development, not Vercel preview links.
const enabled = process.env.NODE_ENV === "production" && process.env.VERCEL_ENV !== "preview";

/**
 * Google Tag Manager, which loads Google Analytics 4. Rendered by every root
 * layout. The "gtm.js" event is what starts the GA4 tag inside the container,
 * so it has to be pushed before the script loads.
 */
export default function Analytics() {
  if (!enabled) return null;

  return (
    <>
      <Script id="gtm-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});`}
      </Script>
      <Script id="gtm" src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} strategy="afterInteractive" />
    </>
  );
}
