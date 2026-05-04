// Sección de Beneficios destacados
// Editá los beneficios desde el array "benefits"
import React from "react";

const benefits = [
  {
    icon: "⚡️",
    title: "Respondé más rápido",
    description: "Tus clientes reciben respuestas inmediatas, sin esperas ni demoras, todos los días y a toda hora.",
  },
  {
    icon: "📥",
    title: "No pierdas consultas",
    description: "Cada mensaje queda registrado y gestionado, para que no se te escape ningún potencial cliente.",
  },
  {
    icon: "📇",
    title: "Organizá tus clientes",
    description: "Centralizá y clasificá tus contactos para un seguimiento profesional y ordenado.",
  },
  {
    icon: "🚀",
    title: "Convertí más oportunidades",
    description: "Detectá intereses y aumentá tus ventas con seguimientos automáticos y personalizados.",
  },
];

export const Benefits: React.FC = () => (
  <section className="w-full py-16 px-4 bg-gradient-to-b from-white via-zinc-50 to-white dark:from-zinc-900 dark:via-zinc-950 dark:to-black">
    <div className="max-w-5xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
        {benefits.map((b, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center bg-white dark:bg-zinc-900 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 sm:p-8 border border-zinc-100 dark:border-zinc-800 group hover:scale-[1.04]"
          >
            <div className="text-4xl mb-4 select-none">{b.icon}</div>
            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 mb-2 text-center">{b.title}</h3>
            <p className="text-zinc-600 dark:text-zinc-300 text-center text-base">{b.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
