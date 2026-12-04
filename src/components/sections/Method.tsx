import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import Rule from "@/components/ui/Rule";
import { fadeInUp, stagger, useReveal } from "@/components/motion";
import Destaque from "@/components/ui/Destaque";

const STEPS = [
  {
    tag: "Etapa 01",
    title: "Acesso.",
    text: "Você confirma o pagamento e libera o **acesso de leitura** às contas. **Nunca pedimos senha.** É daqui que o prazo começa a contar.",
  },
  {
    tag: "Etapa 02",
    title: "Análise.",
    text: "Revisamos rastreamento, estrutura, públicos, criativos e página, e entregamos o relatório em **até 5 dias úteis**.",
  },
  {
    tag: "Etapa 03",
    title: "Plano.",
    text: "Apresentamos o resultado em uma reunião de **até 1 hora**. Você sai com o **plano de ação em mãos**.",
  },
];

/**
 * Acompanha o scroll. Continua ativo com prefers-reduced-motion, porque o movimento é o próprio scroll
 * do usuário (sem animação autônoma); nesse caso só a mola de suavização é desligada.
 * Devolve a posição do marcador (px) ao longo da linha do tempo e quantas etapas já foram alcançadas. */
function useLinhaDoTempo() {
  const reduced = useReducedMotion();
  const palco = useRef<HTMLElement>(null);
  const trilho = useRef<HTMLDivElement>(null);
  const lista = useRef<HTMLOListElement>(null);
  const [horizontal, setHorizontal] = useState(false);
  const [paradas, setParadas] = useState<number[]>([0]);
  const [ativas, setAtivas] = useState(1);

  // Mede onde cada etapa começa (topo no mobile, esquerda no desktop)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const medir = () => {
      const h = mq.matches;
      setHorizontal(h);
      const itens = Array.from(lista.current?.children ?? []) as HTMLElement[];
      if (itens.length) setParadas(itens.map((el) => (h ? el.offsetLeft : el.offsetTop)));
    };
    medir();
    const ro = new ResizeObserver(medir);
    if (lista.current) ro.observe(lista.current);
    mq.addEventListener("change", medir);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", medir);
    };
  }, []);

  // A seção fica presa na tela (sticky) enquanto o scroll percorre o "palco"; o progresso desse trecho move o marcador
  const { scrollYProgress } = useScroll({ target: palco, offset: ["start start", "end end"] });
  const suave = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  const total = paradas[paradas.length - 1] ?? 0;
  // Com movimento reduzido, o marcador segue o scroll direto, sem a mola
  const pos = useTransform(reduced ? scrollYProgress : suave, (p) => Math.min(Math.max((p - 0.05) / 0.75, 0), 1) * total);
  const preenchido = useTransform(pos, (v) => v + 4);

  // Acende as etapas que o marcador já alcançou (lê as paradas por ref para não usar valor antigo)
  const paradasRef = useRef(paradas);
  paradasRef.current = paradas;
  const atualizar = (v: number) => {
    const n = Math.max(1, paradasRef.current.filter((p) => v >= p - 2).length);
    setAtivas((a) => (a === n ? a : n));
  };
  useMotionValueEvent(pos, "change", atualizar);
  useEffect(() => atualizar(pos.get()), [paradas]); // eslint-disable-line react-hooks/exhaustive-deps

  return { palco, trilho, lista, horizontal, pos, preenchido, ativas };
}

export default function Method() {
  const reveal = useReveal();
  const { palco, trilho, lista, horizontal, pos, preenchido, ativas } = useLinhaDoTempo();

  return (
    <section ref={palco} id="metodo" aria-labelledby="metodo-titulo" className="relative h-[240vh] lg:h-[230vh]">
      {/* Fica presa abaixo da navbar (80px) até o marcador terminar o trajeto; depois a página segue */}
      <div className="sticky top-20 flex h-[calc(100svh-5rem)] items-center overflow-hidden">
      <div className="container-v">
        <motion.div variants={stagger} {...reveal}>
          <motion.div variants={fadeInUp}>
            <SectionLabel number="03">Como funciona</SectionLabel>
          </motion.div>
          <motion.h2 id="metodo-titulo" variants={fadeInUp} className="mt-4 text-[30px] font-medium leading-[1.05] tracking-[-0.02em] sm:text-display-3 lg:mt-8">
            Três etapas. Prazo definido.
          </motion.h2>
        </motion.div>

        <motion.div ref={trilho} variants={stagger} {...reveal} className="relative mt-8 lg:mt-16">
          {/* Fio da linha do tempo: horizontal no desktop */}
          <div className="absolute left-0 right-0 top-[3px] hidden lg:block">
            <Rule tone="escuro" draw inherit />
          </div>
          {/* Vertical no mobile */}
          <span aria-hidden="true" className="absolute bottom-0 left-[3px] top-0 w-px bg-g800 lg:hidden" />

          {/* Marcador que acompanha o scroll, com o trecho já percorrido em verde */}
          <motion.span
            aria-hidden="true"
            className={`pointer-events-none absolute z-[1] block bg-sinal ${horizontal ? "left-0 top-[3px] h-px" : "left-[3px] top-0 w-px"}`}
            style={horizontal ? { width: preenchido } : { height: preenchido }}
          />
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute -left-[3px] -top-[3px] z-[2] block h-[14px] w-[14px] rounded-full bg-sinal"
            style={{ boxShadow: "var(--brilho-sinal)", ...(horizontal ? { x: pos } : { y: pos }) }}
          />

          <ol ref={lista} className="grid grid-cols-1 gap-7 lg:grid-cols-3 lg:gap-6">
            {STEPS.map((s, i) => {
              const acesa = i < ativas;
              return (
                <motion.li key={s.tag} variants={fadeInUp} className="relative pl-10 lg:pl-0 lg:pr-12">
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 z-[1] block h-2 w-2 rounded-full transition-colors duration-300 ${acesa ? "bg-sinal" : "bg-off"}`}
                  />
                  <p className={`rotulo transition-colors duration-300 lg:pt-12 ${i < ativas ? "text-sinal" : "text-c500"}`}>{s.tag}</p>
                  <h3 className="mt-2 text-[24px] font-medium leading-tight tracking-[-0.02em] lg:mt-6 lg:text-titulo-1">{s.title}</h3>
                  <p className="mt-1.5 max-w-[36ch] text-texto-s text-c500 lg:mt-4 lg:text-texto"><Destaque>{s.text}</Destaque></p>
                </motion.li>
              );
            })}
          </ol>
        </motion.div>
      </div>
      </div>
    </section>
  );
}
