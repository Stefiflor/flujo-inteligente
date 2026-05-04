// Landing principal para portfolio y producto SaaS
// Editá los textos desde los componentes en /components
import { Hero } from "../components/Hero";
import { AboutUs } from "../components/AboutUs";
import { Benefits } from "../components/Benefits";
import { WhatWeDo } from "../components/WhatWeDo";
import { MainProduct } from "../components/MainProduct";
import { HowItWorks } from "../components/HowItWorks";
import { UseCases } from "../components/UseCases";
import { RealExample } from "../components/RealExample";
import { Differentiator } from "../components/Differentiator";
import { DevServices } from "../components/DevServices";
import { FinalCTA } from "../components/FinalCTA";

export default function Home() {
  // Si querés cambiar el número de WhatsApp, editá la prop whatsappNumber en FinalCTA
  return (
    <main className="flex flex-col w-full min-h-screen bg-zinc-50 dark:bg-black font-sans">
      {/* HERO: impacto fuerte */}
      <Hero />

      {/* BENEFICIOS DESTACADOS */}
      <Benefits />

      {/* SOBRE NOSOTROS */}
      <AboutUs />

      {/* QUÉ HACEMOS */}
      <WhatWeDo />

      {/* PRODUCTO / SERVICIO PRINCIPAL */}
      <MainProduct />

      {/* CÓMO FUNCIONA */}
      <HowItWorks />

      {/* CASOS DE USO */}
      <UseCases />

      {/* EJEMPLO REAL */}
      <RealExample />

      {/* DIFERENCIAL */}
      <Differentiator />

      {/* SERVICIOS COMO DEVELOPERS */}
      <DevServices />

      {/* CTA FINAL */}
      <FinalCTA whatsappNumber="5491122334455" />
    </main>
  );
}
