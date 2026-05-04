// Componente Hero: sección de impacto principal
// Editá los textos desde las props o directamente aquí
import React from "react";
import { ProductMockup } from "./ProductMockup";

interface HeroProps {
  onHowItWorks?: () => void;
  onContact?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onHowItWorks, onContact }) => (
  <section className="w-full flex flex-col items-center justify-center py-24 px-4 text-center bg-gradient-to-b from-white via-zinc-50 to-white dark:from-zinc-900 dark:via-zinc-950 dark:to-black relative overflow-hidden">
    {/* Badges de confianza */}
    <div className="flex flex-wrap gap-3 justify-center mb-8">
      <span className="inline-block bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200 rounded-full px-4 py-1 text-sm font-semibold shadow-sm">Sistemas inteligentes</span>
      <span className="inline-block bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200 rounded-full px-4 py-1 text-sm font-semibold shadow-sm">Automatización</span>
      <span className="inline-block bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-200 rounded-full px-4 py-1 text-sm font-semibold shadow-sm">Atención omnicanal</span>
    </div>
    <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 text-zinc-900 dark:text-zinc-50 leading-tight tracking-tight drop-shadow-sm">
      Desarrollamos sistemas<br className="hidden md:inline" /> que trabajan por vos
    </h1>
    <p className="text-base xs:text-lg sm:text-xl md:text-2xl text-zinc-600 dark:text-zinc-300 mb-8 sm:mb-10 max-w-2xl mx-auto font-medium">
      Creamos soluciones inteligentes que responden consultas, organizan clientes y te ayudan a convertir más sin aumentar tu carga de trabajo.
    </p>
    <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xs sm:max-w-md justify-center mx-auto mb-8">
      <button
        className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-green-500 text-white rounded-full px-8 py-4 font-bold text-lg shadow-lg hover:from-blue-700 hover:to-green-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
        onClick={onHowItWorks}
      >
        Ver cómo funciona
      </button>
      <button
        className="w-full sm:w-auto bg-white border-2 border-zinc-200 text-zinc-900 rounded-full px-8 py-4 font-bold text-lg shadow-lg hover:bg-zinc-50 dark:bg-zinc-900 dark:text-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
        onClick={onContact}
      >
        Trabajar con nosotros
      </button>
    </div>
    {/* Visual del producto o mockup */}
    <ProductMockup />
  </section>
);
