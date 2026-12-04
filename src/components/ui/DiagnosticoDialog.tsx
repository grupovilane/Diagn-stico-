import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Icon from "@/components/ui/Icon";
import { buildWhatsappUrl, type Respostas } from "@/config";
import { EASE } from "@/components/motion";
import { trackWhatsAppClick, type CtaLocation } from "@/lib/tracking";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Campo = {
  key: keyof Respostas;
  pergunta: string;
  ajuda?: string;
  type: string;
  autoComplete?: string;
  maxLength: number;
  valido: (v: string) => boolean;
  erro: string;
};

const CAMPOS: Campo[] = [
  {
    key: "nome",
    pergunta: "Qual é o seu nome?",
    type: "text",
    autoComplete: "name",
    maxLength: 80,
    valido: (v) => v.trim().length >= 2,
    erro: "Informe seu nome.",
  },
  {
    key: "email",
    pergunta: "Qual é o seu e-mail?",
    type: "email",
    autoComplete: "email",
    maxLength: 120,
    valido: (v) => EMAIL.test(v.trim()),
    erro: "Informe um e-mail válido.",
  },
  {
    key: "telefone",
    pergunta: "Qual é o seu telefone com DDD?",
    type: "tel",
    autoComplete: "tel",
    maxLength: 20,
    valido: (v) => {
      const digitos = v.replace(/\D/g, "").length;
      return digitos === 10 || digitos === 11;
    },
    erro: "Informe o telefone com DDD, com 10 ou 11 números.",
  },
  {
    key: "segmento",
    pergunta: "Qual é o seu segmento?",
    ajuda: "Por exemplo: moda, saúde, imobiliário ou serviços.",
    type: "text",
    maxLength: 80,
    valido: (v) => v.trim().length >= 2,
    erro: "Informe o segmento da empresa.",
  },
  {
    key: "projeto",
    pergunta: "Fale em poucas palavras sobre seu projeto.",
    type: "text",
    maxLength: 200,
    valido: (v) => v.trim().length >= 3,
    erro: "Escreva pelo menos 3 caracteres.",
  },
];

const VAZIO: Respostas = { nome: "", email: "", telefone: "", segmento: "", projeto: "" };

type Props = { location: CtaLocation; plataforma?: string; onClose: () => void };

/** Formulário em etapas. Uma pergunta por vez. Ao final, abre o WhatsApp com as respostas. */
export default function DiagnosticoDialog({ location, plataforma, onClose }: Props) {
  const reduced = useReducedMotion();
  const painelRef = useRef<HTMLDivElement>(null);
  const retornoFoco = useRef<HTMLElement | null>(document.activeElement as HTMLElement | null);
  const [passo, setPasso] = useState(0);
  const [respostas, setRespostas] = useState<Respostas>(VAZIO);
  const [erro, setErro] = useState<string | null>(null);
  const [enviado, setEnviado] = useState(false);

  const campo = CAMPOS[passo];
  const ultimo = passo === CAMPOS.length - 1;
  const url = buildWhatsappUrl(respostas, plataforma);

  useEffect(() => {
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const retorno = retornoFoco.current;
    return () => {
      document.body.style.overflow = overflowAnterior;
      window.removeEventListener("keydown", onKey);
      retorno?.focus();
    };
  }, [onClose]);

  /** Mantém o foco dentro do diálogo enquanto ele estiver aberto. */
  function prenderFoco(e: ReactKeyboardEvent<HTMLDivElement>) {
    if (e.key !== "Tab" || !painelRef.current) return;
    const focaveis = painelRef.current.querySelectorAll<HTMLElement>("button, input, a[href]");
    if (focaveis.length === 0) return;
    const primeiro = focaveis[0];
    const ultimoFoco = focaveis[focaveis.length - 1];
    if (e.shiftKey && document.activeElement === primeiro) {
      e.preventDefault();
      ultimoFoco.focus();
    } else if (!e.shiftKey && document.activeElement === ultimoFoco) {
      e.preventDefault();
      primeiro.focus();
    }
  }

  function alterar(valor: string) {
    setRespostas((r) => ({ ...r, [campo.key]: valor }));
    if (erro) setErro(null);
  }

  function avancar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!campo.valido(respostas[campo.key])) {
      setErro(campo.erro);
      return;
    }
    setErro(null);
    if (!ultimo) {
      setPasso(passo + 1);
      return;
    }
    trackWhatsAppClick(location);
    window.open(url, "_blank", "noopener,noreferrer");
    setEnviado(true);
  }

  function voltar() {
    setErro(null);
    setPasso(passo - 1);
  }

  const descricao = erro ? "erro-campo" : campo.ajuda ? "ajuda-campo" : undefined;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
      style={{ background: "rgba(10, 10, 10, 0.92)" }}
    >
      <motion.div
        ref={painelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="diagnostico-titulo"
        onKeyDown={prenderFoco}
        initial={reduced ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="max-h-[100dvh] w-full overflow-y-auto rounded-t-bloco border border-g800 bg-g900 p-6 sm:max-w-[560px] sm:rounded-bloco sm:p-12"
      >
        <div className="flex items-center justify-between gap-6">
          <h2 id="diagnostico-titulo" className="rotulo text-c500">
            Diagnóstico técnico
          </h2>
          <button type="button" onClick={onClose} className="link-mono py-2">
            Fechar
          </button>
        </div>

        {enviado ? (
          <div className="mt-16">
            <p className="text-titulo-1">Falta um passo.</p>
            <p className="mt-6 text-texto-l text-c500">
              O WhatsApp foi aberto com as suas respostas. Envie a mensagem para confirmar o pedido.
            </p>
            <div className="mt-12 flex flex-wrap items-center gap-8">
              <a href={url} target="_blank" rel="noopener noreferrer" className="glass lg-button btn-linha" data-glass-interactive>
                <span>Abrir WhatsApp de novo</span>
              </a>
              <button type="button" onClick={onClose} className="btn-texto">
                Fechar
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={avancar} noValidate className="mt-10">
            <p className="numeral text-c500">
              0{passo + 1} / 0{CAMPOS.length}
            </p>
            <div className="mt-4 h-px w-full bg-g800" aria-hidden="true">
              <span
                className="block h-px bg-off transition-[width] duration-300 ease-vilane"
                style={{ width: `${((passo + 1) / CAMPOS.length) * 100}%` }}
              />
            </div>

            <motion.div
              key={passo}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="mt-12"
            >
              <label htmlFor={campo.key} className="block text-titulo-1">
                {campo.pergunta}
              </label>
              <input
                id={campo.key}
                name={campo.key}
                type={campo.type}
                autoComplete={campo.autoComplete}
                maxLength={campo.maxLength}
                value={respostas[campo.key]}
                onChange={(e) => alterar(e.target.value)}
                autoFocus
                aria-invalid={erro ? true : undefined}
                aria-describedby={descricao}
                className="mt-10 w-full border-0 border-b border-g800 bg-transparent pb-4 text-titulo-2 text-off focus:border-off"
              />
              {erro && (
                <p id="erro-campo" role="alert" className="mt-4 text-texto-s text-c500">
                  {erro}
                </p>
              )}
              {!erro && campo.ajuda && (
                <p id="ajuda-campo" className="mt-4 text-texto-s text-c500">
                  {campo.ajuda}
                </p>
              )}
            </motion.div>

            <div className="mt-14 flex items-center justify-between gap-6">
              {passo > 0 ? (
                <button type="button" onClick={voltar} className="btn-texto">
                  Voltar
                </button>
              ) : (
                <span />
              )}
              <button type="submit" className="btn-sinal">
                <span className="btn-conteudo">
                  {ultimo ? "Enviar pelo WhatsApp" : "Continuar"}
                  <Icon name="seta" size={16} />
                </span>
              </button>
            </div>

            {ultimo && (
              <p className="micro mt-10 text-c500">
                Seus dados seguem só na mensagem do WhatsApp. O site não guarda essas respostas.
              </p>
            )}
          </form>
        )}
      </motion.div>
    </div>
  );
}
