import type { Variants } from "framer-motion";

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

/** Variant-level transitions override the component's `transition` prop
 * entirely in Framer Motion, so delays must be baked into the variant. */
export function withDelay(variants: Variants, delay: number): Variants {
  const visible = variants.visible;
  if (typeof visible !== "object" || visible === null) return variants;

  return {
    ...variants,
    visible: {
      ...visible,
      transition: { ...(visible as { transition?: object }).transition, delay },
    },
  };
}
