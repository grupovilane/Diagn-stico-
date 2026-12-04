import { Link } from "react-router-dom";
import LogoHorizontal from "@/components/brand/LogoHorizontal";
import { NAV_LINKS } from "@/config";

type Props = { home?: boolean };

export default function Footer({ home = true }: Props) {
  const prefix = home ? "" : "/";

  return (
    <footer className="border-t border-g800 pb-6 pt-10 lg:pb-10 lg:pt-24">
      <div className="container-v">
        <div className="grid grid-cols-4 gap-x-6 gap-y-5 lg:grid-cols-12 lg:gap-y-12">
          <div className="col-span-4 lg:col-span-4">
            <Link to="/" className="flex min-h-[44px] items-center text-off" aria-label="Vilane Marketing, página inicial">
              <LogoHorizontal className="h-auto w-[148px]" />
            </Link>
            <p className="mt-3 max-w-[44ch] text-texto-s text-c500 lg:mt-6">Assessoria de marketing digital focada em <strong>aumento de receita</strong> e performance competitiva. Nos baseamos em dados e projeções, <strong>sem achismo</strong>.</p>
          </div>

          <nav aria-label="Rodapé" className="col-span-4 lg:col-span-5 lg:col-start-6">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-0 lg:gap-y-4">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={`${prefix}${l.href}`} className="link-mono">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <Link to="/privacidade" className="link-mono">
                  Política de privacidade
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <p className="micro mt-6 border-t lg:mt-20 border-g800 pt-6 text-c500">© 2026 Vilane Marketing. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
