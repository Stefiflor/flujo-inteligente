// Componente Qué Hacemos
// Editá los bloques desde el array "services"
import React from "react";

const services = [
  {
    title: "Desarrollo de sistemas a medida",
    description: "Creamos soluciones adaptadas a las necesidades de cada negocio, desde cero y con foco en resultados reales.",
  },
  {
    title: "Automatización de procesos",
    description: "Reducimos tareas manuales y repetitivas para que puedas enfocarte en lo importante.",
  },
  {
    title: "Integración de canales",
    description: "Conectamos WhatsApp, web, Instagram y más para centralizar la gestión de clientes.",
  },
  {
    title: "Sistemas inteligentes para atención y ventas",
    description: "Implementamos tecnología que entiende y responde a tus clientes, ayudando a vender más.",
  },
];

export const WhatWeDo: React.FC = () => (
  <section className="w-full py-12 px-4 bg-zinc-50 dark:bg-zinc-950">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center text-zinc-900 dark:text-zinc-50">Qué hacemos</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {services.map((service, idx) => (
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
