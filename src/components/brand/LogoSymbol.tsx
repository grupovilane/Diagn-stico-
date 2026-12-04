type Props = { className?: string; decorative?: boolean };

/** Símbolo VΛ oficial. Cor vem de currentColor: off-white no escuro, preto no claro. Nunca verde. */
export default function LogoSymbol({ className, decorative = false }: Props) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="currentColor"
      className={className}
      {...(decorative ? { "aria-hidden": true, focusable: false } : { role: "img", "aria-label": "Vilane" })}
    >
      <path d="M0 0 L23.3 100 L33.47 100 L56.78 0 L39.83 0 L28.39 49.11 L16.94 0 Z M60.17 100 L71.61 50.89 L83.06 100 L100 100 L76.7 0 L66.53 0 L43.22 100 Z" />
    </svg>
  );
}
