import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/components/motion";
import LogoHorizontal from "@/components/brand/LogoHorizontal";
import LogoSymbol from "@/components/brand/LogoSymbol";
import ButtonLinha from "@/components/ui/ButtonLinha";
import { NAV_LINKS } from "@/config";
import { useDiagnostico } from "@/lib/diagnostico";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const { abrir } = useDiagnostico();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    /*
     * Navbar flutuante em Liquid Glass (skill liquid-glass): uma cápsula de vidro que flutua sobre o conteúdo.
     * Ocupa os mesmos 80px de antes (12 de respiro + 56 da cápsula + 12), então nada abaixo precisa mudar.
     * Por baixo, o desfoque progressivo (scroll edge effect da Apple) separa o conteúdo que passa sob a barra.
     * Dentro do vidro, nada é vidro: links e botão usam preenchimento comum (HIG: não empilhar vidro).
     */
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 h-20">
      <div
        className="lg-progressive-blur"
        data-direction="top"
        data-blur="16"
        data-layers="5"
        aria-hidden="true"
        style={{ position: "fixed", zIndex: 0, height: "104px", ["--lg-pb-tint" as string]: "rgb(10 10 10 / 0.55)" }}
      />
      <div
        className="glass nav-vidro container-v pointer-events-auto relative z-10 mt-3 grid h-14 grid-cols-[1fr_auto_1fr] items-center gap-6 px-2 lg:flex lg:justify-between lg:pl-7"
        style={{ borderRadius: "999px" }}
      >
        <a href="#inicio" className="col-start-2 flex min-h-[44px] items-center justify-self-center text-off lg:col-auto" aria-label="Vilane Marketing, voltar ao início">
          <LogoHorizontal className="hidden h-auto w-[148px] md:block" />
          <LogoSymbol decorative className="h-7 w-7 md:hidden" />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="link-mono">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => abrir("navbar")}
          aria-haspopup="dialog"
          className="hidden h-10 items-center rounded-full bg-off px-5 text-[14px] font-medium text-black transition-colors duration-200 hover:bg-off2 lg:inline-flex"
        >
          <span>Agendar diagnóstico</span>
        </button>

        <button
          type="button"
          className="link-mono col-start-3 justify-self-end rounded-full px-4 lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Fechar" : "Menu"}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            key="menu-mobile"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: -28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: reduced ? 0.25 : 0.42, ease: EASE }}
            style={{ transformOrigin: "top center" }}
            className="pointer-events-auto fixed inset-x-0 bottom-0 top-20 z-40 origin-top overflow-y-auto border-t border-g800 bg-black shadow-none lg:hidden"
          >
            <motion.nav
              aria-label="Menu"
              className="container-v flex min-h-full flex-col justify-between pb-12 pt-6"
              initial="fechado"
              animate="aberto"
              variants={{
                fechado: {},
                aberto: { transition: { staggerChildren: reduced ? 0 : 0.06, delayChildren: reduced ? 0 : 0.1 } },
              }}
            >
              <ul>
                {NAV_LINKS.map((l) => (
                  <motion.li
                    key={l.href}
                    className="border-b border-g800"
                    variants={{
                      fechado: { opacity: 0, y: reduced ? 0 : -12 },
                      aberto: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } },
                    }}
                  >
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="block py-6 text-[40px] font-medium leading-none tracking-[-0.025em] text-off"
                    >
                      {l.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                className="mt-12"
                variants={{
                  fechado: { opacity: 0, y: reduced ? 0 : -12 },
                  aberto: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } },
                }}
              >
                <ButtonLinha location="navbar" onClick={() => setOpen(false)}>
                  Agendar diagnóstico
                </ButtonLinha>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
