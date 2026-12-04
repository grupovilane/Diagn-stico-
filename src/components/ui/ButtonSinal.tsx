import Icon from "./Icon";
import { useDiagnostico } from "@/lib/diagnostico";
import type { CtaLocation } from "@/lib/tracking";

type Props = {
  children: string;
  location: CtaLocation;
  /** Plataforma escolhida, que entra na mensagem do WhatsApp */
  plataforma?: string;
  className?: string;
};

/** Botão primário, verde sólido da marca. Abre o formulário de diagnóstico em etapas. */
export default function ButtonSinal({ children, location, plataforma, className = "" }: Props) {
  const { abrir } = useDiagnostico();
  return (
    <button type="button" onClick={() => abrir(location, plataforma)} aria-haspopup="dialog"
      className={`btn-sinal ${className}`}
    >
      <span className="btn-conteudo">
        {children}
        <Icon name="seta" size={16} />
      </span>
    </button>
  );
}
