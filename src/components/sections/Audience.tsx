import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import { fadeInUp, stagger, useReveal } from "@/components/motion";

const COLUMNS = [
  {
    title: "É para você se",
    items: [
      "Sua empresa já vende e investe em anúncios.",
      "Você não sabe se a verba está virando receita.",
      "Quer uma segunda opinião antes de trocar de agência ou de estratégia.",
    ],
  },
  {
    title: "Não é para você se",
    items: [
      "Você ainda não rodou nenhuma campanha.",
      "Procura alguém para postar no Instagram.",
      "Espera resultado garantido antes de olhar os números.",
    ],
  },
];

/** Seção clara 2 de 2. */
export default function Audience() {
  const reveal = useReveal();

  return (
    <section aria-labelledby="publico-titulo" className="tema-claro secao bg-off text-black">
      <div className="container-v">
        <SectionLabel number="06" tone="claro">
          Para quem é
        </SectionLabel>
        <h2 id="publico-titulo" className="sr-only">
          Para quem é
        </h2>

        <motion.div variants={stagger} {...reveal} className="mt-6 grid grid-cols-1 gap-4 sm:gap-6 lg:mt-16 lg:grid-cols-2">
          {COLUMNS.map((col, i) => {
            const sim = i === 0;
            return (
              <motion.div
                key={col.title}
                variants={fadeInUp}
                /* espaço até a etiqueta no canto: padding de 24 (mobile) + 1 de borda no bloco claro */
                style={{ ["--espaco" as string]: sim ? "24px" : "25px" }}
                className={`rounded-bloco px-6 py-6 sm:p-12 ${sim ? "bg-black text-off" : "border border-black text-black"}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-titulo-1">{col.title}</h3>
                  <span
                    aria-hidden="true"
                    className={`rotulo shrink-0 rounded-[max(4px,calc(var(--raio-bloco)-var(--espaco)))] border px-3 py-1.5 ${sim ? "border-sinal text-sinal" : "border-black text-black"}`}
                  >
                    {sim ? "Sim" : "Não"}
                  </span>
                </div>
                <ul className={`mt-5 border-b sm:mt-10 ${sim ? "border-g800" : "border-black/20"}`}>
                  {col.items.map((item, n) => (
                    <li
                      key={item}
                      className={`grid grid-cols-[40px_1fr] gap-x-4 border-t py-3.5 sm:py-6 ${sim ? "border-g800" : "border-black/20"}`}
                    >
                      <span className={`numeral pt-1 ${sim ? "text-sinal" : "text-c700"}`}>{String(n + 1).padStart(2, "0")}</span>
                      <span className={`text-[17px] leading-6 sm:text-texto-l ${sim ? "" : "text-c700"}`}>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
