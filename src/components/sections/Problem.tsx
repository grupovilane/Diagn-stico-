import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import Icon from "@/components/ui/Icon";
import { fadeInUp, stagger, useReveal } from "@/components/motion";
import Destaque from "@/components/ui/Destaque";

const ROWS = [
  ["Rastreamento que não conta.", "Pixel e eventos registrando **venda que não existiu**, ou deixando de registrar a que existiu."],
  ["Públicos competindo entre si.", "Campanhas da mesma conta disputando o mesmo cliente e **encarecendo o próprio lance**."],
  ["Criativos cansados.", "Os mesmos anúncios rodando há meses **para quem já viu e já decidiu**."],
  ["Página que não converte.", "O clique chega, mas a página **demora, confunde ou pede demais**."],
  ["Relatório de vaidade.", "Curtida, alcance e impressão no painel. **Receita, ninguém mostra.**"],
];

export default function Problem() {
  const reveal = useReveal();

  return (
    <section id="problema" aria-labelledby="problema-titulo" className="secao">
      <div className="container-v">
        <motion.div variants={stagger} {...reveal}>
          <motion.div variants={fadeInUp}>
            <SectionLabel number="01">O problema</SectionLabel>
          </motion.div>
          <motion.h2 id="problema-titulo" variants={fadeInUp} className="mt-8 max-w-[18ch] text-display-3">
            Dinheiro sendo gasto sem saber para onde vai.
          </motion.h2>
        </motion.div>

      </div>

      <motion.ol
        variants={stagger}
        {...reveal}
        className="container-v mt-10 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:mt-16 xl:grid-cols-5"
      >
        {ROWS.map(([title, text], i) => {
          const claro = i === ROWS.length - 1;
          return (
            <motion.li
              key={title}
              variants={fadeInUp}
              className={`flex flex-col rounded-bloco p-6 sm:min-h-[256px] sm:p-8 xl:min-h-[420px] xl:p-7 ${
                claro ? "bg-off text-black sm:col-span-2 xl:col-span-1" : i % 2 === 0 ? "bg-g900 text-off" : "bg-g800 text-off"
              }`}
            >
              <span className={`numeral ${claro ? "text-c700" : "text-c500"}`}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-[20px] sm:mt-6 font-medium uppercase leading-[1.1] tracking-[-0.01em] xl:text-[18px]">{title}</h3>
              <p className={`mt-3 text-texto sm:mt-5 ${claro ? "text-c700" : "text-c500"}`}><Destaque>{text}</Destaque></p>
              <span className="mt-auto pt-5 sm:pt-8 xl:pt-10" aria-hidden="true">
                <Icon name="seta" size={20} />
              </span>
            </motion.li>
          );
        })}
      </motion.ol>
    </section>
  );
}
