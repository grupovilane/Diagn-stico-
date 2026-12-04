import { motion, useReducedMotion } from "framer-motion";
import { drawLine, viewportOnce } from "@/components/motion";

type Props = {
  className?: string;
  /** "escuro" usa grafite-800; "claro" usa off-white-3; "sinal" usa o verde. */
  tone?: "escuro" | "claro" | "sinal" | "suave";
  /** Desenha da esquerda para a direita ao entrar na tela. */
  draw?: boolean;
  /** Controlado pelo pai (variants). Quando true, herda o estado do container. */
  inherit?: boolean;
  delay?: number;
};

const TONES = {
  escuro: "bg-g800",
  claro: "bg-off3",
  sinal: "bg-sinal",
  suave: "bg-c500",
};

/** Fio de 1px: o principal elemento gráfico da página. */
export default function Rule({ className = "", tone = "suave", draw = false, inherit = false, delay = 0 }: Props) {
  const reduced = useReducedMotion();
  const base = `block h-px origin-left ${TONES[tone]} ${className}`;

  if (!draw || reduced) return <span aria-hidden="true" className={base} />;

  if (inherit) {
    return <motion.span aria-hidden="true" className={base} variants={drawLine} />;
  }

  return (
    <motion.span
      aria-hidden="true"
      className={base}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={drawLine}
      transition={{ delay }}
    />
  );
}
