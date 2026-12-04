import { useReducedMotion, type Variants } from "framer-motion";

/** Herdado de 4Top: motion.ts */
export const EASE = [0.22, 1, 0.36, 1] as const;

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
};

export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

/** Movimento de assinatura: o fio desenha da esquerda para a direita. */
export const drawLine: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.8, ease: EASE } },
};

export const viewportOnce = { once: true, margin: "-80px" } as const;

/**
 * Props de entrada para containers. Com prefers-reduced-motion,
 * tudo nasce no estado final, sem animação.
 */
export function useReveal() {
  const reduced = useReducedMotion();
  return reduced
    ? ({ initial: "show", animate: "show" } as const)
    : ({ initial: "hidden", whileInView: "show", viewport: viewportOnce } as const);
}
