import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, Route, Routes } from "react-router-dom";
import Index from "@/pages/Index";
import Privacidade from "@/pages/Privacidade";
import ConsentBar from "@/components/ui/ConsentBar";
import { DiagnosticoProvider } from "@/lib/diagnostico";
// Liquid Glass (Asimov Academy, MIT): material de vidro dos botões. Antes do index.css para os nossos ajustes valerem.
import "./vendor/liquid-glass/liquid-glass.css";
import "./vendor/liquid-glass/liquid-glass.js";
import "./index.css";
import { iniciarMemoriaDeScroll } from "@/lib/scrollMemoria";

iniciarMemoriaDeScroll();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* HashRouter: as rotas ficam em #/privacidade e funcionam abrindo o arquivo direto */}
    <HashRouter>
      <DiagnosticoProvider>
        {/* Grão de filme global, herdado da 4Top, no limite de 0.035 */}
        <div aria-hidden="true" className="noise pointer-events-none fixed inset-0 z-[60] opacity-[0.035] mix-blend-overlay" />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/privacidade" element={<Privacidade />} />
          <Route path="*" element={<Index />} />
        </Routes>
        <ConsentBar />
      </DiagnosticoProvider>
    </HashRouter>
  </StrictMode>,
);
