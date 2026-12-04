import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { loadTracking, readConsent, saveConsent, type Consent } from "@/lib/tracking";

/** Barra de consentimento (LGPD). Rastreamento só carrega depois do aceite. */
export default function ConsentBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const c = readConsent();
    if (c === "aceito") loadTracking();
    else if (c === null) setVisible(true);
  }, []);

  if (!visible) return null;

  const choose = (value: Consent) => {
    saveConsent(value);
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Consentimento de cookies"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-g800 bg-g900"
    >
      <div className="container-v flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between md:gap-10">
        <p className="text-texto-s text-c500">
          Usamos cookies de medição para entender de onde vêm os contatos. Nada é carregado sem a sua escolha.{" "}
          <Link to="/privacidade" className="text-off underline underline-offset-4">
            Política de privacidade
          </Link>
        </p>
        <div className="flex shrink-0 gap-3">
          <button type="button" onClick={() => choose("recusado")} className="glass lg-button btn-linha" data-glass-interactive>
            <span>Recusar</span>
          </button>
          <button type="button" onClick={() => choose("aceito")} className="glass lg-button btn-linha" data-glass-interactive>
            <span>Aceitar</span>
          </button>
        </div>
      </div>
    </div>
  );
}
