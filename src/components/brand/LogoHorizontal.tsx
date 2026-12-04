type Props = { className?: string };

/** Assinatura horizontal oficial (símbolo + VILΛNE). */
export default function LogoHorizontal({ className }: Props) {
  return (
    <svg viewBox="0 0 651 100" fill="currentColor" role="img" aria-label="Vilane Marketing" className={className}>
      <path d="M0 0 L23.3 100 L33.47 100 L56.78 0 L39.83 0 L28.39 49.11 L16.94 0 Z M60.17 100 L71.61 50.89 L83.06 100 L100 100 L76.7 0 L66.53 0 L43.22 100 Z" />
      <path d="M175.7 100 L184.3 100 L218 0 L203.67 0 L180 70.23 L156.33 0 L142 0 Z M267 100 L267 0 L253 0 L253 100 Z M309 100 L359 100 L359 87.12 L323 87.12 L323 0 L309 0 Z M412 29.77 L435.67 100 L450 100 L416.3 0 L407.7 0 L374 100 L388.33 100 Z M544.17 100 L559 100 L559 0 L545 0 L545 76.34 L499.83 0 L485 0 L485 100 L499 100 L499 23.66 Z M601 0 L601 100 L651 100 L651 87.12 L615 87.12 L615 55.44 L646 55.44 L646 42.56 L615 42.56 L615 12.88 L651 12.88 L651 0 Z" />
    </svg>
  );
}
