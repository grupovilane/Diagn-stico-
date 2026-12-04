import { useEffect } from "react";
import { Link } from "react-router-dom";
import LogoHorizontal from "@/components/brand/LogoHorizontal";
import SectionLabel from "@/components/ui/SectionLabel";
import Footer from "@/components/sections/Footer";

/** Página simples com placeholder. Substituir pelo texto jurídico aprovado antes de publicar. */
export default function Privacidade() {
  useEffect(() => {
    document.title = "Política de privacidade | Vilane Marketing";
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <header className="h-20 border-b border-g800">
        <div className="container-v flex h-full items-center justify-between">
          <Link to="/" className="text-off" aria-label="Vilane Marketing, voltar ao início">
            <LogoHorizontal className="h-auto w-[148px]" />
          </Link>
          <Link to="/" className="link-mono">
            Voltar
          </Link>
        </div>
      </header>
      <main className="secao">
        <div className="container-v max-w-[720px]">
          <SectionLabel>Documento</SectionLabel>
          <h1 className="mt-8 text-display-3">Política de privacidade</h1>
          <div className="mt-16 space-y-6 text-texto-l text-c500">
            <p>[Texto da política de privacidade a ser fornecido pela Vilane Marketing.]</p>
            <p>[Controlador dos dados]  ·  [Contato do encarregado]  ·  [Data da última atualização]</p>
            <p>
              [Descrever os dados coletados pela barra de consentimento: Meta Pixel e Google Analytics 4, carregados
              apenas após o aceite.]
            </p>
          </div>
        </div>
      </main>
      <Footer home={false} />
    </>
  );
}
