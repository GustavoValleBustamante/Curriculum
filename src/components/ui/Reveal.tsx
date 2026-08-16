import type { ReactNode } from "react";
import { motion, type Variants } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { fadeUp, withDelay } from "@/lib/animations";

export function Reveal({
  children,
  variants = fadeUp,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  variants?: Variants;
  delay?: number;
  className?: string;
}) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={delay ? withDelay(variants, delay) : variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}
