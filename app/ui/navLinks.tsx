"use client";

import Link from "next/link";

export default function NavLinks({ desktop = false }) {
  return (
    <div
      className={`flex ${
        desktop
          ? "flex-row items-center gap-6 justify-end" // escritorio → derecha
          : "flex-col items-center gap-4"             // móvil → centrado
      }`}
    >
      <Link href="/historial" className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-white transition-colors">
        Historial
      </Link>

      <Link href="/incidencias" className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-white transition-colors">
        Incidencias
      </Link>

      {/* Botón dentro de NavLinks */}
        <Link
        href="/nuevo-incidente"
        className="
            rounded-lg px-4 h-10
            bg-primary hover:bg-blue-600
            text-white text-sm font-bold
            transition-colors
            shadow-md shadow-blue-500/20
            flex items-center justify-center
        "
        >
        Nuevo Incidente
        </Link>

    </div>
  );
}
