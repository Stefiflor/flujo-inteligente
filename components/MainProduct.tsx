// Componente Producto/Servicio Principal
// Editá los textos y subsecciones desde el array "features"
import React from "react";

const features = [
  {
    title: "Responde consultas automáticamente",
    description: "Atiende a tus clientes en cualquier momento, sin demoras ni respuestas genéricas.",
  },
  {
    title: "Organiza clientes",
    description: "Guarda y clasifica cada contacto para que no pierdas oportunidades.",
  },
  {
    title: "Detecta oportunidades de venta",
    description: "Identifica intereses y te avisa cuando hay chances de concretar una venta.",
  },
  {
    title: "Hace seguimiento automático",
    description: "Envía recordatorios y mensajes de seguimiento para aumentar la conversión.",
  },
];

export const MainProduct: React.FC = () => (
  <section className="w-full py-16 px-4 bg-white dark:bg-zinc-900">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center text-zinc-900 dark:text-zinc-50">
        Sistemas de atención inteligente
      </h2>
      <p className="text-lg text-center text-zinc-600 dark:text-zinc-300 mb-10 max-w-2xl mx-auto">
        Creamos sistemas que atienden consultas, responden preguntas, capturan datos y detectan oportunidades comerciales automáticamente.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {features.map((feature, idx) => (
          <div
            key={idx}
            className="rounded-2xl bg-zinc-50 dark:bg-zinc-950 shadow p-6 flex flex-col gap-2 border border-zinc-100 dark:border-zinc-800"
          >
            <h3 className="font-semibold text-lg text-zinc-900 dark:text-zinc-50">{feature.title}</h3>
            <p className="text-zinc-600 dark:text-zinc-300">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
