import type { ReactNode } from "react";
import LogoSymbol from "./LogoSymbol";

type Props = {
  number: string;
  phrase?: string;
  children: ReactNode;
  className?: string;
  /** Mostra o símbolo VΛ no canto superior esquerdo. */
  simbolo?: boolean;
};

const WORDS = ["Estratégia", "Dados", "Receita"];

/**
 * Estrutura fixa das peças Vilane:
 * símbolo no canto superior esquerdo, três palavras empilhadas à direita,
 * numeração com fio no rodapé esquerdo e frase curta no rodapé direito.
 */
export default function CornerFrame({ number, phrase, children, className = "", simbolo = true }: Props) {
  return (
    <div className={`relative z-10 flex flex-col justify-between gap-0 lg:gap-16 ${className}`}>
      <div className="flex items-start justify-between">
        {simbolo ? (
          /* Área de proteção: metade da altura do símbolo */
          <div className="-m-[14px] p-[14px] opacity-0 lg:opacity-100">
            <LogoSymbol decorative className="h-7 w-7 text-off" />
          </div>
        ) : (
          <span />
        )}
        <ul className="rotulo hidden flex-col items-end text-c500 lg:flex" aria-hidden="true">
          {WORDS.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      </div>

      {children}

      <div className="hidden items-end justify-between gap-6 lg:flex">
        <div className="numeral flex items-center gap-4 text-c500" aria-hidden="true">
          <span>{number}</span>
        </div>
        {phrase && <p className="micro text-right text-c500">{phrase}</p>}
      </div>
    </div>
  );
}
