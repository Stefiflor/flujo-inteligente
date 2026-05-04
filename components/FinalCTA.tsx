// Componente CTA Final premium
import React from "react";

interface FinalCTAProps {
  whatsappNumber?: string; // formato internacional, ej: 5491122334455
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ whatsappNumber = "5491122334455" }) => {
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Hola!%20Quiero%20una%20demo%20de%20su%20sistema%20inteligente.`;
  return (
    <section className="w-full py-24 px-4 flex flex-col items-center bg-gradient-to-b from-white via-zinc-50 to-white dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
      <div className="max-w-2xl w-full text-center flex flex-col items-center bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl border border-zinc-100 dark:border-zinc-800 px-8 py-16">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-zinc-900 dark:text-zinc-50 tracking-tight">
          ¿Querés ver cómo funcionaría en tu negocio?
        </h2>
        <p className="text-xl text-zinc-600 dark:text-zinc-300 mb-10 font-medium">
          Te mostramos una demo adaptada a tu rubro.
        </p>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white font-bold rounded-full px-10 py-5 text-xl shadow-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          Solicitar demo
        </a>
      </div>
    </section>
  );
};
