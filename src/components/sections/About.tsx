import { motion } from "framer-motion";
import foto from "@/assets/vilane-foto.webp";
import SectionLabel from "@/components/ui/SectionLabel";
import { fadeInUp, stagger, useReveal } from "@/components/motion";

const NUMEROS = [
  ["+150", "clientes atendidos"],
  ["~50", "segmentos diferentes"],
];

/** Quem somos, com a foto à direita. */
export default function About() {
  const reveal = useReveal();

  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="secao border-t border-g800">
      <div className="container-v">
        <SectionLabel number="04">Quem somos</SectionLabel>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-x-6">
          <motion.div variants={stagger} {...reveal} className="lg:col-span-7">
            <motion.h2 id="sobre-titulo" variants={fadeInUp} className="max-w-[18ch] text-display-3">
              Somos a Vilane Marketing.
            </motion.h2>
            <motion.p variants={fadeInUp} className="mt-5 max-w-[52ch] text-texto-l text-c500 lg:mt-8">
              Somos uma <strong>assessoria especializada</strong> em gestão de projeto, tráfego e estratégias para ganho de receita. Já atendemos <strong>mais de 150 clientes</strong> de <strong>quase 50 segmentos</strong> diferentes.
            </motion.p>
            <motion.p variants={fadeInUp} className="mt-4 max-w-[52ch] text-texto-l text-c500 lg:mt-6">
              Não fazemos o que uma agência de marketing comum faz. Medimos resultados com <strong>previsibilidade, projeção, estudo de mercado e gestão</strong>, combinando tudo com a frente de marketing digital.
            </motion.p>

            <motion.dl variants={fadeInUp} className="mt-8 grid max-w-[520px] grid-cols-2 gap-4 lg:mt-12 lg:gap-6">
              {NUMEROS.map(([valor, rotulo]) => (
                <div key={rotulo} className="border-t border-g800 pt-5">
                  <dt className="micro text-c500">{rotulo}</dt>
                  <dd className="mt-3 text-titulo-1">{valor}</dd>
                </div>
              ))}
            </motion.dl>

            <motion.div variants={fadeInUp} className="mt-8 max-w-[52ch] border-t border-g800 pt-6 lg:mt-14 lg:pt-10">
              <p className="rotulo text-c500">Sobre mim</p>
              <h3 className="mt-4 text-titulo-2">Victor França</h3>
              <p className="mt-2 text-texto text-sinal">CEO &amp; Founder · Estrategista digital</p>
              <p className="mt-5 text-texto-l text-c500">
                Sou especialista em <strong>aumento de receita</strong> e em <strong>ganho de demanda qualificada</strong> por
                meio do marketing digital. Tenho <strong>mais de 4 anos de experiência</strong> na área e expertise suficiente
                para <strong>alavancar a sua receita</strong>.
              </p>
            </motion.div>
          </motion.div>

          <motion.div variants={fadeInUp} {...reveal} className="flex w-full items-end lg:col-span-5 lg:self-end">
            <img src={foto} alt="Retrato de um integrante da Vilane Marketing" width={1346} height={1169} loading="lazy" className="h-auto w-full [-webkit-mask-image:radial-gradient(ellipse_100%_105%_at_50%_0%,#000_80%,transparent_100%)] [mask-image:radial-gradient(ellipse_100%_105%_at_50%_0%,#000_80%,transparent_100%)]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
