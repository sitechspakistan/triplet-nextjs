export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const HIDDEN = { position: "absolute", left: "-10000px", width: 1, height: 1, opacity: 0 };

/** Off-screen field that only bots fill in; the API ignores those submissions. */
export const Honeypot = () => (
  <input name="nickname" tabIndex={-1} autoComplete="off" aria-hidden="true" style={HIDDEN} />
);
