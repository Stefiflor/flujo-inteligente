// Componente Sobre Nosotros
// Editá el texto desde aquí
import React from "react";
import Image from "next/image";

export const AboutUs: React.FC = () => (
  <section className="w-full py-24 px-4 flex flex-col items-center bg-gradient-to-b from-zinc-50 via-zinc-100 to-white dark:from-zinc-900 dark:via-zinc-950 dark:to-black">
    <div className="max-w-5xl w-full mx-auto flex flex-col items-center">
      {/* Título y subtítulo */}
      <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-zinc-900 dark:text-zinc-50 text-center tracking-tight leading-tight">Quiénes somos</h2>
      <p className="text-xl md:text-2xl text-zinc-600 dark:text-zinc-300 mb-16 text-center max-w-2xl font-medium">
        Somos desarrolladores que construimos soluciones reales para negocios. Combinamos desarrollo web, automatización e inteligencia artificial para crear sistemas que resuelven problemas concretos.
      </p>

      {/* Cards de equipo */}
      <div className="w-full flex flex-col md:flex-row gap-8 md:gap-14 justify-center items-center">
        {/* Card Stefi */}
        <div
          className="group bg-white dark:bg-zinc-900 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col items-center px-6 py-10 sm:px-10 sm:py-14 max-w-xs sm:max-w-sm w-full border border-zinc-100 dark:border-zinc-800 hover:scale-[1.045] hover:-translate-y-1"
        >
          <div className="w-32 h-32 sm:w-40 sm:h-40 mb-6 sm:mb-8 relative">
            <Image
              src="/Stefi.jpg"
              alt="Stefi profile"
              fill
              className="rounded-full object-cover border-4 border-zinc-100 dark:border-zinc-800 shadow-lg"
              sizes="128px, (min-width: 640px) 160px"
              priority
            />
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-1">Stefi</h3>
          <span className="text-base sm:text-lg font-semibold text-blue-600 dark:text-blue-400 mb-2 sm:mb-3">Full Stack Developer</span>
          <p className="text-zinc-600 dark:text-zinc-300 text-center text-base sm:text-lg font-normal leading-relaxed">
            Especializada en desarrollo web, automatización y soluciones enfocadas en negocio.
          </p>
        </div>

        {/* Card Matías */}
        <div
          className="group bg-white dark:bg-zinc-900 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col items-center px-6 py-10 sm:px-10 sm:py-14 max-w-xs sm:max-w-sm w-full border border-zinc-100 dark:border-zinc-800 hover:scale-[1.045] hover:-translate-y-1"
        >
          <div className="w-32 h-32 sm:w-40 sm:h-40 mb-6 sm:mb-8 relative">
            <Image
              src="/Matias.jpg"
              alt="Matías profile"
              fill
              className="rounded-full object-cover border-4 border-zinc-100 dark:border-zinc-800 shadow-lg"
              sizes="128px, (min-width: 640px) 160px"
              priority
            />
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-1">Matías</h3>
          <span className="text-base sm:text-lg font-semibold text-blue-600 dark:text-blue-400 mb-2 sm:mb-3">Automation & AI Developer</span>
          <p className="text-zinc-600 dark:text-zinc-300 text-center text-base sm:text-lg font-normal leading-relaxed">
            Enfocado en sistemas inteligentes, integración de servicios y soluciones escalables.
          </p>
        </div>
      </div>
    </div>
  </section>
);
