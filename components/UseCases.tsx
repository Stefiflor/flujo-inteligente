// Componente Casos de Uso
// Editá los casos desde el array "cases"
import React from "react";

const cases = [
  {
    title: "Agencia de turismo",
    benefit: "Responde consultas y capta leads automáticamente, incluso fuera de horario.",
  },
  {
    title: "Peluquería / estética",
    benefit: "Agenda turnos y responde dudas sin intervención manual.",
  },
  {
    title: "Gimnasio",
    benefit: "Informa horarios, promociones y registra nuevos interesados al instante.",
  },
  {
    title: "Servicios y comercios",
    benefit: "Centraliza la atención y no pierde oportunidades de venta.",
  },
];

export const UseCases: React.FC = () => (
  <section className="w-full py-16 px-4 bg-white dark:bg-zinc-900">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center text-zinc-900 dark:text-zinc-50">Casos de uso</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {cases.map((c, idx) => (
          <div
            key={idx}
            className="rounded-2xl bg-zinc-50 dark:bg-zinc-950 shadow p-6 flex flex-col gap-2 border border-zinc-100 dark:border-zinc-800"
          >
            <h3 className="font-semibold text-lg text-zinc-900 dark:text-zinc-50">{c.title}</h3>
            <p className="text-zinc-600 dark:text-zinc-300">{c.benefit}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
