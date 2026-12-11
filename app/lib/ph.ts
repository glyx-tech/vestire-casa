import type { CSSProperties } from "react";

// Photo helper: sets an image + a gradient fallback.
// If the file doesn't exist yet, the gradient shows instead.
export const ph = (
  file: string,
  fallback = "linear-gradient(135deg,#cdbba0,#8a7458)"
): CSSProperties =>
  ({ "--img": `url(/images/${file})`, "--fb": fallback } as CSSProperties);