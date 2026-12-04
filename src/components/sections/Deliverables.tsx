import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import ReportPreview from "./ReportPreview";
import { fadeInUp, stagger, useReveal } from "@/components/motion";
import Destaque from "@/components/ui/Destaque";

const ITEMS = [
  ["Rastreamento.", "Se pixel, eventos e conversões **estão contando o que deveriam**."],
  ["Estrutura de campanhas.", "O que está organizado e o que **mistura objetivos e públicos**."],
  ["Públicos.", "Onde há sobreposição e **onde a verba está sendo desperdiçada**."],
  ["Criativos.", "O que segura a atenção e **o que já perdeu força**."],
  ["Página de destino.", "Velocidade, **clareza da oferta** e caminho até o contato."],
  ["Plano de ação.", "As melhorias **em ordem de impacto na receita**, com o que fazer primeiro."],
];

/** Seção clara 1 de 2. Sem verde no off-white. */
export default function Deliverables() {
  const reveal = useReveal();

  return (
    <section id="entregas" aria-labelledby="entregas-titulo" className="tema-claro secao bg-off text-black">
      <div className="container-v">
        <motion.div variants={stagger} {...reveal}>
          <motion.div variants={fadeInUp}>
            <SectionLabel number="02" tone="claro">O que você recebe</SectionLabel>
          </motion.div>
          <motion.h2 id="entregas-titulo" variants={fadeInUp} className="mt-8 max-w-[16ch] text-display-3">
            Um raio-x da conta, em linguagem de negócio.
          </motion.h2>
          <motion.p variants={fadeInUp} className="mt-5 max-w-[56ch] text-texto sm:mt-8 sm:text-texto-l text-c700">
            Você recebe um <strong>relatório com cada área da conta avaliada</strong> e um <strong>plano de ação em ordem de prioridade</strong>. Veja também um exemplo de como cada área aparece.
          </motion.p>
        </motion.div>

        <div className="mt-8 grid grid-cols-4 gap-x-6 gap-y-10 lg:mt-16 lg:gap-y-16 lg:grid-cols-12">
          <div className="col-span-4 lg:col-span-5">
          <p className="rotulo mb-3 !text-[13px] sm:mb-5 sm:!text-[14px] !leading-5 text-black">O que está no relatório</p>
          <motion.ol variants={stagger} {...reveal} className="border-b border-off3">
            {ITEMS.map(([title, text], i) => (
              <motion.li key={title} variants={fadeInUp} className="grid grid-cols-[28px_1fr] gap-x-3 border-t border-off3 py-3.5 sm:grid-cols-[40px_1fr] sm:gap-x-4 sm:py-6">
                <span className="numeral pt-1 text-c700 sm:pt-2">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-[18px] font-medium leading-6 tracking-[-0.01em] sm:text-titulo-2">{title}</h3>
                  <p className="mt-1 text-texto-s text-c700 sm:mt-2 sm:text-texto"><Destaque>{text}</Destaque></p>
                </div>
              </motion.li>
            ))}
          </motion.ol>
          </div>

          <motion.div variants={fadeInUp} {...reveal} className="col-span-4 lg:col-span-7 lg:sticky lg:top-32 lg:self-start">
            <ReportPreview />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
