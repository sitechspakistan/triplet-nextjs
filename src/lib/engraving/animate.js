// When to draw: both helpers start on a canvas, keep it sharp when its size
// changes, respect "reduce motion" and return a function that stops them.

export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Matches the canvas to its size on screen, clears it and calls paint(g, width, height). */
function render(canvas, paint) {
  const { width, height } = canvas.getBoundingClientRect();
  if (!width || !height) return;
  const ratio = Math.min(devicePixelRatio || 1, 2);
  const w = Math.round(width * ratio);
  const h = Math.round(height * ratio);
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  const g = canvas.getContext("2d");
  g.setTransform(ratio, 0, 0, ratio, 0, 0);
  g.clearRect(0, 0, width, height);
  paint(g, width, height);
}

/** Draws itself once, the first time it comes into view: paint(g, width, height, drawn), drawn from 0 to 1. */
export function drawOnce(canvas, paint, { duration = 1700, threshold = 0.25 } = {}) {
  let drawn = reducedMotion() ? 1 : 0;
  let frame = 0;
  const update = () => drawn > 0 && render(canvas, (g, w, h) => paint(g, w, h, drawn));

  const resize = new ResizeObserver(update);
  resize.observe(canvas);

  const view = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      view.disconnect();
      const start = performance.now();
      const step = (now) => {
        drawn = Math.min(1, Math.max(0.01, (now - start) / duration));
        update();
        if (drawn < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    },
    { threshold }
  );
  if (drawn < 1) view.observe(canvas);

  return () => {
    resize.disconnect();
    view.disconnect();
    cancelAnimationFrame(frame);
  };
}

/** Follows the scroll: read() gives the current value, paint(g, width, height, value) draws it when it changes. */
export function drawOnScroll(canvas, read, paint) {
  let value;
  let frame = 0;
  const update = () => {
    value = read();
    render(canvas, (g, w, h) => paint(g, w, h, value));
  };
  const onScroll = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => read() !== value && update());
  };

  const resize = new ResizeObserver(update);
  resize.observe(canvas);
  addEventListener("scroll", onScroll, { passive: true });

  return () => {
    resize.disconnect();
    removeEventListener("scroll", onScroll);
    cancelAnimationFrame(frame);
  };
}
