import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import ButtonSinal from "@/components/ui/ButtonSinal";
import Icon from "@/components/ui/Icon";
import { useDiagnostico } from "@/lib/diagnostico";
import type { CtaLocation } from "@/lib/tracking";
import { fadeInUp, stagger, useReveal } from "@/components/motion";

/**
 * Valores editáveis. Cada plataforma tem a sua lista de tarefas.
 * A soma dos itens é o preço da plataforma. O pacote conjunto é o valor com desconto.
 */
const META: [string, number][] = [
  ["Análise da conta", 85],
  ["Revisão de rastreamento, pixel e eventos", 85],
  ["Estrutura de campanhas e públicos", 70],
  ["Análise de criativos e página de destino", 70],
  ["Relatório com erros, acertos e melhorias", 45],
  ["Plano de ação em ordem de prioridade", 45],
  ["Reunião de apresentação de até 1 hora", 30],
];
const GOOGLE: [string, number][] = [
  ["Análise da conta", 85],
  ["Revisão de rastreamento, tags e conversões", 85],
  ["Estrutura de campanhas", 70],
  ["Análise de palavras-chave e termos de pesquisa", 70],
  ["Relatório com erros, acertos e melhorias", 45],
  ["Plano de ação em ordem de prioridade", 45],
  ["Reunião de apresentação de até 1 hora", 30],
];
const PLATAFORMAS: { nome: string; itens: [string, number][]; location: CtaLocation }[] = [
  { nome: "Meta Ads", itens: META, location: "oferta-meta" },
  { nome: "Google Ads", itens: GOOGLE, location: "oferta-google" },
];
const PRECO_PACOTE = 700;

const brl = (n: number) => `R$ ${n.toLocaleString("pt-BR")}`;
const soma = (itens: [string, number][]) => itens.reduce((t, [, v]) => t + v, 0);
const SEPARADOS = PLATAFORMAS.reduce((t, p) => t + soma(p.itens), 0);
const ECONOMIA = SEPARADOS - PRECO_PACOTE;

export default function Offer() {
  const reveal = useReveal();
  const { abrir } = useDiagnostico();

  return (
    <section id="oferta" aria-labelledby="oferta-titulo" className="secao border-t border-g800">
      <div className="container-v">
        <SectionLabel number="05">Investimento</SectionLabel>

        <motion.div variants={stagger} {...reveal} className="mt-10 lg:mt-16">
          <motion.h2 id="oferta-titulo" variants={fadeInUp} className="max-w-[18ch] text-display-3">
            Escolha a plataforma. Ou as duas.
          </motion.h2>
          <motion.p variants={fadeInUp} className="micro mt-4 text-c500 lg:mt-6">
            Pagamento único
          </motion.p>
        </motion.div>

        <motion.div variants={stagger} {...reveal} className="mt-6 grid grid-cols-1 gap-4 sm:gap-6 lg:mt-16 lg:grid-cols-2">
          {PLATAFORMAS.map(({ nome, itens, location }) => (
            <motion.article key={nome} variants={fadeInUp} className="flex flex-col rounded-bloco border border-g800 bg-g900 px-5 py-6 sm:p-12">
              <div className="flex items-baseline justify-between gap-4 sm:block">
                <h3 className="rotulo text-c500">{nome}</h3>
                <p className="text-[34px] font-medium tracking-[-0.02em] max-sm:leading-none sm:mt-6 sm:text-display-3">{brl(soma(itens))}</p>
              </div>
              <p className="mt-4 border-l-2 border-sinal pl-3 text-texto-s text-off sm:mt-6 sm:pl-4 sm:text-texto">
                Relatório em <strong>até 5 dias úteis</strong>, a partir da liberação do acesso de leitura.
              </p>

              <ul className="mt-5 sm:mt-10">
                {itens.map(([item, valor]) => (
                  <li key={item} className="flex items-baseline justify-between gap-4 border-t border-g800 py-2 text-texto-s sm:gap-6 sm:py-4 sm:text-texto">
                    <span>{item}</span>
                    <span className="numeral shrink-0 text-c500">{brl(valor)}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => abrir(location, `${nome} · ${brl(soma(itens))}`)}
                aria-haspopup="dialog"
                className="glass lg-button btn-linha mt-5 w-full sm:mt-auto"
                data-glass-interactive
              >
                <span>Quero o diagnóstico de {nome}</span>
                <Icon name="seta" size={16} />
              </button>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          variants={stagger}
          {...reveal}
          className="mt-4 grid grid-cols-1 items-center gap-5 rounded-bloco border border-sinal bg-black px-5 py-6 sm:mt-6 sm:gap-8 sm:p-12 lg:grid-cols-12"
        >
          <motion.div variants={fadeInUp} className="lg:col-span-7">
            <p className="rotulo text-sinal">Meta Ads + Google Ads juntos</p>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-2 sm:mt-6">
              <span className="text-display-3">{brl(PRECO_PACOTE)}</span>
              <span className="numeral text-c500 line-through">{brl(SEPARADOS)}</span>
            </p>
            <p className="micro mt-3 text-c500 sm:mt-4">Desconto de {brl(ECONOMIA)} no pacote completo</p>
          </motion.div>

          <motion.div variants={fadeInUp} className="lg:col-span-5">
            <ButtonSinal location="oferta" plataforma="Meta Ads + Google Ads" className="w-full">
              Quero meu diagnóstico
            </ButtonSinal>
            <p className="micro mt-4 text-c500 sm:mt-5">
              Acesso só de visualização. As contas continuam suas.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
