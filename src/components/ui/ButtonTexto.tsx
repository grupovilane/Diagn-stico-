type Props = {
  href: string;
  children: string;
  className?: string;
};

/** Botão secundário em Liquid Glass neutro (o texto fica num span: a skill pede não mexer no texto direto do .glass). */
export default function ButtonTexto({ href, children, className = "" }: Props) {
  return (
    <a href={href} className={`glass lg-button btn-vidro ${className}`} data-glass-interactive>
      <span>{children}</span>
    </a>
  );
}
