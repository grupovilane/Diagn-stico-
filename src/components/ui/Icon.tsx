/**
 * Ícones próprios. Grid de 24px, traço de 1.5px, terminais retos, junções em quina, sem preenchimento.
 */
type Name = "seta" | "mais" | "menos";

const PATHS: Record<Name, string> = {
  seta: "M4 12 H19 M13 6 L19 12 L13 18",
  mais: "M12 5 V19 M5 12 H19",
  menos: "M5 12 H19",
};

type Props = { name: Name; size?: number; className?: string };

export default function Icon({ name, size = 16, className }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
