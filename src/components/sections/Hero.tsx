import { motion, useReducedMotion } from "framer-motion";
import CornerFrame from "@/components/brand/CornerFrame";
import ButtonSinal from "@/components/ui/ButtonSinal";
import ButtonTexto from "@/components/ui/ButtonTexto";
import SectionLabel from "@/components/ui/SectionLabel";
import { fadeInUp, stagger } from "@/components/motion";

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section id="inicio" aria-labelledby="hero-titulo" className="relative flex overflow-hidden pt-20 lg:min-h-screen">
      {/* Símbolo VΛ oficial em grafite, ocupando a coluna direita de cima a baixo, com a linha de luz a 13° */}
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 100 100"
        className="pointer-events-none absolute right-[-8%] top-0 aspect-square h-[70%] lg:h-full"
      >
        <path
          fill="var(--grafite-900)"
          d="M0 0 L23.3 100 L33.47 100 L56.78 0 L39.83 0 L28.39 49.11 L16.94 0 Z M60.17 100 L71.61 50.89 L83.06 100 L100 100 L76.7 0 L66.53 0 L43.22 100 Z"
        />
        {/* Linha de luz: inclinação de 13° em relação à vertical, cruzando o meio do V e do Λ */}
        <line
          className="hidden lg:inline"
          x1="66"
          y1="-5"
          x2="41.8"
          y2="100"
          stroke="var(--verde-sinal)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          style={{ filter: "drop-shadow(0 0 16px rgba(201, 240, 74, 0.45))" }}
        />
      </svg>

      <div className="container-v relative flex">
        <CornerFrame number="01" simbolo={false} className="w-full pb-10 pt-4 lg:py-12">
          <motion.div
            variants={stagger}
            initial={reduced ? "show" : "hidden"}
            animate="show"
            className="grid grid-cols-4 lg:grid-cols-12"
          >
            <div className="col-span-4 lg:col-span-7">
              <motion.div variants={fadeInUp}>
                <SectionLabel>Somos uma assessoria de Marketing</SectionLabel>
              </motion.div>

              <motion.h1 id="hero-titulo" variants={fadeInUp} className="mt-8 text-display-1">
                <span className="block text-sinal lg:whitespace-nowrap">Seu anúncio vende</span>
                <span className="block text-off">ou só gasta?</span>
              </motion.h1>

              <motion.p variants={fadeInUp} className="mt-10 max-w-[560px] text-texto-l text-c500">
                Analisamos suas contas de <strong>Meta e Google Ads</strong> e entregamos um relatório com o que está errado, o que
                está funcionando e <strong>o que fazer primeiro para gerar receita</strong>.
              </motion.p>

              <motion.div variants={fadeInUp} className="mt-12 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-8">
                <ButtonSinal location="hero" className="w-full sm:w-auto">Quero meu diagnóstico</ButtonSinal>
                <ButtonTexto href="#entregas" className="w-full sm:w-auto">Ver o que está incluso</ButtonTexto>
              </motion.div>

              <motion.p variants={fadeInUp} className="mt-8 max-w-[560px] border-l-2 border-sinal pl-4 text-texto text-off">
                Relatório entregue em <strong>até 5 dias úteis</strong>, a partir da liberação do acesso de leitura às suas contas.
              </motion.p>
              <motion.p variants={fadeInUp} className="micro mt-6 text-c500">
                Sem mensalidade. Sem fidelidade.
              </motion.p>
            </div>
          </motion.div>
        </CornerFrame>
      </div>
    </section>
  );
}
