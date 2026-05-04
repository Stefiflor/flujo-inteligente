// Componente Ejemplo Real de Conversación (mockup chat premium)
import React from "react";

const clientMsg = "Hola, ¿cuánto sale la excursión al lago?";
const systemMsg = "Hola 😊 ¿Para qué fecha estás pensando viajar y cuántas personas serían?";
const actions = [
  "guarda el lead",
  "clasifica el interés",
  "notifica al negocio",
];

export const RealExample: React.FC = () => (
  <section className="w-full py-20 px-4 bg-gradient-to-b from-white via-zinc-50 to-white dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
    <div className="w-full max-w-md mx-auto px-0 xs:px-2">
      <h2 className="text-3xl md:text-4xl font-extrabold mb-8 text-center text-zinc-900 dark:text-zinc-50 tracking-tight">Ejemplo real</h2>
      <div className="rounded-3xl shadow-xl border border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-0 overflow-hidden mb-4 w-full">
        {/* Header chat */}
        <div className="bg-gradient-to-r from-blue-100 via-green-100 to-purple-100 dark:from-blue-900 dark:via-zinc-900 dark:to-purple-900 px-6 py-3 flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800">
          <span className="w-3 h-3 rounded-full bg-green-400 inline-block" />
          <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-200">Chat de ejemplo</span>
        </div>
        {/* Mensajes */}
        <div className="flex flex-col gap-3 px-3 xs:px-4 sm:px-6 py-6 sm:py-8 bg-zinc-50 dark:bg-zinc-950 min-h-[120px]">
          {/* Cliente */}
          <div className="flex justify-start">
            <div className="bg-white dark:bg-zinc-800 rounded-2xl rounded-bl-sm px-3 py-2 sm:px-4 sm:py-3 shadow text-zinc-900 dark:text-zinc-100 max-w-[90vw] sm:max-w-[80%] text-base border border-zinc-100 dark:border-zinc-800">
              {clientMsg}
            </div>
          </div>
          {/* Sistema */}
          <div className="flex justify-end">
            <div className="bg-gradient-to-br from-blue-500 to-green-400 text-white rounded-2xl rounded-br-sm px-3 py-2 sm:px-4 sm:py-3 shadow-lg max-w-[90vw] sm:max-w-[80%] text-base border border-blue-200 dark:border-blue-700">
              {systemMsg}
            </div>
          </div>
        </div>
      </div>
      <ul className="flex flex-col gap-1 items-center">
        {actions.map((a, idx) => (
          <li key={idx} className="text-sm text-zinc-500 dark:text-zinc-400">• {a}</li>
        ))}
      </ul>
    </div>
  </section>
);
