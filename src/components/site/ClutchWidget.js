const COMPANY_ID = "1672818";

/**
 * Clutch's rating widget (type 1: logo, stars, review count), embedded as its
 * iframe directly instead of through Clutch's widget.js. The script only adds
 * this same iframe after the page has finished loading, so embedding it
 * ourselves makes it appear with the page and needs no client JavaScript.
 *
 * The widget page itself is transparent with dark grey text. Two details make
 * it sit cleanly on our dark pages:
 *  - color-scheme "light" matches the widget page; when an iframe's scheme
 *    differs from the parent's (ours is dark), Chrome paints it solid white.
 *  - on dark backgrounds (`onDark`), invert + hue-rotate turns the text light
 *    while keeping Clutch's red stars and logo dot red.
 */
export default function ClutchWidget({ onDark = true, className }) {
  const params = new URLSearchParams({
    ref_domain: "creativetriplet.com",
    uid: COMPANY_ID,
    rel_nofollow: "true",
    ref_path: "/",
  });

  return (
    <iframe
      className={className}
      src={`https://widget.clutch.co/widgets/get/1?${params}`}
      title="Creative Triplet reviews on Clutch"
      width="172"
      height="40"
      scrolling="no"
      style={{
        border: 0,
        display: "block",
        colorScheme: "light",
        filter: onDark ? "invert(1) hue-rotate(180deg)" : undefined,
      }}
    />
  );
}
