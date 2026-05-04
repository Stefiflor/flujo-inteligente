// Componente Servicios como Developers
// Editá los servicios desde el array "devServices"
import React from "react";

const devServices = [
  {
    title: "Desarrollo web",
    description: "Sitios y aplicaciones modernas, rápidas y seguras.",
  },
  {
    title: "Sistemas personalizados",
    description: "Soluciones a medida para necesidades específicas.",
  },
  {
    title: "Integraciones",
    description: "Conectamos tus sistemas y canales para que todo funcione junto.",
  },
  {
    title: "Automatización",
    description: "Optimizamos procesos y reducimos tareas manuales.",
  },
];

export const DevServices: React.FC = () => (
  <section className="w-full py-16 px-4 bg-zinc-50 dark:bg-zinc-950">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center text-zinc-900 dark:text-zinc-50">Servicios como developers</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {devServices.map((service, idx) => (
          <div
            key={idx}
            className="rounded-2xl bg-white dark:bg-zinc-900 shadow p-6 flex flex-col gap-2 border border-zinc-100 dark:border-zinc-800"
          >
            <h3 className="font-semibold text-lg text-zinc-900 dark:text-zinc-50">{service.title}</h3>
            <p className="text-zinc-600 dark:text-zinc-300">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
