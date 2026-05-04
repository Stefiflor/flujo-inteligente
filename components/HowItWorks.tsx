// Componente Cómo Funciona (flujo visual premium)
import React from "react";

const steps = [
  {
    icon: "💬",
    label: "Cliente escribe",
    sub: "WhatsApp / Web / Instagram",
  },
  {
    icon: "🤖",
    label: "El sistema entiende",
    sub: "Detecta la consulta",
  },
  {
    icon: "✉️",
    label: "Responde o pide info",
    sub: "Conversación automática",
  },
  {
    icon: "📇",
    label: "Guarda el lead",
    sub: "Organiza el cliente",
  },
  {
    icon: "🔔",
    label: "Avisa al negocio",
    sub: "Detecta oportunidad",
  },
];

export const HowItWorks: React.FC = () => (
  <section className="w-full py-20 px-4 bg-gradient-to-b from-zinc-50 via-white to-zinc-50 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-extrabold mb-12 text-center text-zinc-900 dark:text-zinc-50 tracking-tight">Cómo funciona</h2>
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0">
        {steps.map((step, idx) => (
          <React.Fragment key={idx}>
            <div className="flex flex-col items-center text-center px-2 md:px-6">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-br from-blue-100 via-white to-green-100 dark:from-blue-900 dark:via-zinc-900 dark:to-green-900 shadow-md mb-3 text-3xl select-none">
                {step.icon}
              </div>
              <div className="text-lg md:text-xl font-bold text-zinc-900 dark:text-zinc-50 mb-1">{step.label}</div>
              <div className="text-sm text-zinc-500 dark:text-zinc-300">{step.sub}</div>
            </div>
            {idx < steps.length - 1 && (
              <div className="hidden md:flex h-1 w-10 bg-gradient-to-r from-blue-300 via-zinc-200 to-green-300 dark:from-blue-900 dark:via-zinc-800 dark:to-green-900 mx-2 rounded-full" />
            )}
            {idx < steps.length - 1 && (
              <div className="md:hidden text-2xl text-zinc-400 dark:text-zinc-600 my-2">↓</div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  </section>
);
