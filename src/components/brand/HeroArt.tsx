import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/components/motion";

type Props = {
  /** Fresta verde com brilho e ponto de sinal. Desligue no CTA final. */
  signal?: boolean;
  className?: string;
};

/**
 * Composição arquitetônica do conceito VΛ.
 * Três planos altos inclinados a 13° (skewX), que vazam pelo topo e pela base.
 * Entre o primeiro e o segundo, uma fresta de 8px em verde: a luz da página.
 */
const PLANES = [
  { left: "14%", width: "26%", color: "var(--grafite-900)", delay: 0 },
  { left: "calc(40% + 8px)", width: "20%", color: "var(--grafite-800)", delay: 0.08 },
  { left: "67%", width: "34%", color: "var(--grafite-900)", delay: 0.16 },
];

export default function HeroArt({ signal = true, className = "" }: Props) {
  const reduced = useReducedMotion();
  const anim = !reduced;

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {PLANES.map((p) => (
        <motion.div
          key={p.left}
          className="absolute"
          style={{
            left: p.left,
            width: p.width,
            top: "-12%",
            bottom: "-12%",
            background: p.color,
            skewX: -13,
          }}
          initial={anim ? { y: 24, opacity: 0 } : false}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: p.delay, ease: EASE }}
        />
      ))}

      {signal && (
        <motion.div
          className="absolute hidden lg:block"
          style={{
            left: "40%",
            width: "8px",
            top: "-12%",
            bottom: "-12%",
            skewX: -13,
          }}
          initial={anim ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
        >
          {/* A luz nasce num ponto e desce pela fresta até vazar pela base */}
          <span
            className="absolute inset-x-0 bottom-0 bg-sinal"
            style={{ top: "22%", boxShadow: "var(--brilho-sinal)" }}
          />
          {/* Ponto de sinal: a única forma circular da página */}
          <span
            className="absolute bg-sinal"
            style={{
              width: 6,
              height: 6,
              left: 1,
              top: "calc(22% - 16px)",
              borderRadius: "50%",
              transform: "skewX(13deg)",
            }}
          />
        </motion.div>
      )}
    </div>
  );
}
