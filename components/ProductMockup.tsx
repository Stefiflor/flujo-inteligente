// Componente visual de mockup de producto/flujo para el Hero
// Usá una imagen de /public o un SVG simple para simular el flujo visual
import React from "react";
import Image from "next/image";

export const ProductMockup: React.FC = () => (
  <div className="w-full flex justify-center mt-8 mb-4 px-0 xs:px-2">
    <div className="relative w-full max-w-xl aspect-[16/7] rounded-3xl overflow-hidden shadow-xl border border-zinc-100 dark:border-zinc-800 bg-gradient-to-br from-zinc-100 via-white to-zinc-50 dark:from-zinc-900 dark:via-zinc-950 dark:to-black flex items-center justify-center">
      {/* Si tenés un mockup real, reemplazá la imagen de abajo */}
      <Image
        src="/window.svg"
        alt="Flujo visual del sistema"
        fill
        className="object-contain p-4 sm:p-8"
        sizes="(max-width: 600px) 100vw, 600px"
        priority
      />
    </div>
  </div>
);
