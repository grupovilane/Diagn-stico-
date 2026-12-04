import * as Accordion from "@radix-ui/react-accordion";
import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import Icon from "@/components/ui/Icon";
import { fadeInUp, stagger, useReveal } from "@/components/motion";
import Destaque from "@/components/ui/Destaque";

const FAQS = [
  ["Preciso ter campanha rodando?", "O ideal é que sim. Se estiver parada, analisamos o **histórico dos últimos meses**."],
  [
    "O diagnóstico garante resultado?",
    "**Não.** Entregamos a análise e o plano. O resultado depende da execução e do cenário atual do segmento e da empresa.",
  ],
  ["Vocês ficam com o meu acesso?", "Não. O acesso é **só de visualização** e você pode **remover** quando quiser."],
  ["Quais plataformas entram?", "**Meta Ads e Google Ads**, além de Google Analytics e Tag Manager quando houver."],
  [
    "E se eu quiser que vocês executem o plano?",
    "O **plano é seu** e pode ser executado por qualquer equipe. Se quiser que a Vilane execute, apresentamos uma proposta separada na reunião.",
  ],
  [
    "Como é feito o pagamento?",
    "O **pagamento é único** e mediante a assinatura de contrato. Aceitamos **cartão de crédito sem juros em até 3 vezes**, débito e Pix.",
  ],
];

export default function FAQ() {
  const reveal = useReveal();

  return (
    <section id="duvidas" aria-labelledby="duvidas-titulo" className="secao">
      <div className="container-v grid grid-cols-4 gap-x-6 gap-y-6 lg:grid-cols-12 lg:gap-y-16">
        <motion.div variants={stagger} {...reveal} className="col-span-4 lg:col-span-4">
          <motion.div variants={fadeInUp}>
            <SectionLabel number="07">Dúvidas</SectionLabel>
          </motion.div>
          <motion.h2 id="duvidas-titulo" variants={fadeInUp} className="mt-4 text-display-3 lg:mt-8">
            Antes de chamar.
          </motion.h2>
        </motion.div>

        <motion.div variants={fadeInUp} {...reveal} className="col-span-4 lg:col-span-7 lg:col-start-6">
          <Accordion.Root type="single" collapsible className="border-b border-g800">
            {FAQS.map(([q, a], i) => (
              <Accordion.Item key={q} value={`item-${i}`} className="border-t border-g800">
                <Accordion.Header asChild>
                  <h3>
                    <Accordion.Trigger className="group flex w-full items-start justify-between gap-6 py-4 text-left text-titulo-2 lg:py-7 text-off transition-colors hover:text-c500">
                      <span>{q}</span>
                      <span className="mt-1 shrink-0 text-c500">
                        <Icon name="mais" size={24} className="group-data-[state=open]:hidden" />
                        <Icon name="menos" size={24} className="hidden group-data-[state=open]:block" />
                      </span>
                    </Accordion.Trigger>
                  </h3>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                  <p className="max-w-[56ch] pb-5 pr-8 text-texto-l lg:pb-8 lg:pr-12 text-c500"><Destaque>{a}</Destaque></p>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </motion.div>
      </div>
    </section>
  );
}
