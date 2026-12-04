import { useDiagnostico } from "@/lib/diagnostico";
import type { CtaLocation } from "@/lib/tracking";

type Props = {
  children: string;
  location: CtaLocation;
  className?: string;
  /** Chamado antes de abrir o formulário (ex.: fechar o menu) */
  onClick?: () => void;
};

/** Botão secundário em Liquid Glass neutro. Abre o formulário de diagnóstico. */
export default function ButtonLinha({ children, location, className = "", onClick }: Props) {
  const { abrir } = useDiagnostico();
  return (
    <button
      type="button"
      onClick={() => {
        onClick?.();
        abrir(location);
      }}
      aria-haspopup="dialog"
      className={`glass lg-button btn-linha ${className}`}
      data-glass-interactive
    >
      <span>{children}</span>
    </button>
  );
}
