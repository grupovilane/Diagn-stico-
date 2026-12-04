import { motion } from "framer-motion";
import CornerFrame from "@/components/brand/CornerFrame";
import HeroArt from "@/components/brand/HeroArt";
import ButtonSinal from "@/components/ui/ButtonSinal";
import { fadeInUp, stagger, useReveal } from "@/components/motion";

export default function FinalCTA() {
  const reveal = useReveal();

  return (
    <section aria-labelledby="cta-titulo" className="relative flex overflow-hidden lg:min-h-[80vh] border-t border-g800">
      {/* Arte do hero, reduzida e espelhada, sem a fresta: a luz está no botão */}
      <div className="absolute inset-y-0 right-0 hidden w-[20%] -scale-x-100 lg:block">
        <HeroArt signal={false} />
      </div>

      <div className="container-v relative flex">
        <CornerFrame number="08" phrase="Do clique ao caixa." className="w-full py-10 lg:py-12">
          <motion.div variants={stagger} {...reveal} className="grid grid-cols-4 lg:grid-cols-12">
            <div className="col-span-4 lg:col-span-10">
              <motion.h2 id="cta-titulo" variants={fadeInUp} className="text-display-1">
                <span className="block text-sinal">As vezes você pode estar gastando dinheiro.</span>
                <span className="block text-off">Te ensinamos a investir corretamente.</span>
              </motion.h2>
              <motion.div variants={fadeInUp} className="mt-8 lg:mt-12">
                <ButtonSinal location="cta-final">Quero meu diagnóstico</ButtonSinal>
              </motion.div>
            </div>
          </motion.div>
        </CornerFrame>
      </div>
    </section>
  );
}
