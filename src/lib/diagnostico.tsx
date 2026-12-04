import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import DiagnosticoDialog from "@/components/ui/DiagnosticoDialog";
import type { CtaLocation } from "@/lib/tracking";

type Contexto = { abrir: (location: CtaLocation, plataforma?: string) => void };

const DiagnosticoContext = createContext<Contexto | null>(null);

/** Guarda o estado do formulário de diagnóstico e renderiza o diálogo uma única vez. */
export function DiagnosticoProvider({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState<CtaLocation | null>(null);
  const [plataforma, setPlataforma] = useState<string | undefined>();
  const abrir = useCallback((loc: CtaLocation, plat?: string) => {
    setPlataforma(plat);
    setLocation(loc);
  }, []);
  const fechar = useCallback(() => setLocation(null), []);
  const valor = useMemo(() => ({ abrir }), [abrir]);

  return (
    <DiagnosticoContext.Provider value={valor}>
      {children}
      {location && <DiagnosticoDialog location={location} plataforma={plataforma} onClose={fechar} />}
    </DiagnosticoContext.Provider>
  );
}

export function useDiagnostico() {
  const ctx = useContext(DiagnosticoContext);
  if (!ctx) throw new Error("useDiagnostico precisa estar dentro de DiagnosticoProvider");
  return ctx;
}
