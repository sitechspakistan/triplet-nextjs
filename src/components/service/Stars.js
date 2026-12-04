const STAR = "M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18.3 5.5 22l1.7-7.4-5.7-5 7.5-.7z";

/** Five-star rating. Pass `reveal` to let ScrollStage pop the stars in. */
export default function Stars({ size = 28, reveal = false, className }) {
  return (
    <span
      className={className}
      style={{ display: "inline-flex", gap: size / 4 }}
      role="img"
      aria-label="5 out of 5 stars"
      data-reveal-stars={reveal ? "" : undefined}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
          <path d={STAR} fill="#F99E1C" />
        </svg>
      ))}
    </span>
  );
}
