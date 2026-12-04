import { useEffect } from "react";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Problem from "@/components/sections/Problem";
import Deliverables from "@/components/sections/Deliverables";
import Method from "@/components/sections/Method";
import About from "@/components/sections/About";
import Offer from "@/components/sections/Offer";
import Audience from "@/components/sections/Audience";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";

export default function Index() {
  useEffect(() => {
    document.title = "Diagnóstico técnico de anúncios | Vilane Marketing";
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Deliverables />
        <Method />
        <About />
        <Offer />
        <Audience />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
