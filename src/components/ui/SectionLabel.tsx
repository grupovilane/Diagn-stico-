type Props = {
  number?: string;
  children: string;
  tone?: "escuro" | "claro";
  className?: string;
};

/** Rótulo de seção: número e nome em mono caixa alta. */
export default function SectionLabel({ number, children, tone = "escuro", className = "" }: Props) {
  const color = tone === "claro" ? "text-c700" : "text-c500";
  return (
    <p className={`rotulo flex items-center gap-3 ${color} ${className}`}>
      {number && <span>{number}</span>}
      <span>{children}</span>
    </p>
  );
}
