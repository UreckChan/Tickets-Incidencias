import Link from "next/link";
import { obtenerUsuarios } from "../lib/incidentes";
import FormularioIncidente from "./FormularioIncidente";

export default async function NuevoIncidentePage() {
  const usuarios = await obtenerUsuarios();

  return (
    <div className="px-4 md:px-40 flex flex-1 justify-center py-10">
      <div className="layout-content-container flex flex-col max-w-[800px] flex-1">
        {/* Page Heading */}
        <div className="flex flex-col gap-2 mb-8 animate-fade-in">
          <div className="flex items-center gap-2 mb-2">
            <Link className="flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-primary dark:text-slate-400 transition-colors" href="/">
              <span className="material-symbols-outlined text-lg">arrow_back</span>
              Volver al Dashboard
            </Link>
          </div>
          <h1 className="text-slate-900 dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">Registrar Nuevo Incidente</h1>
          <p className="text-slate-500 dark:text-[#9da6b9] text-base font-normal leading-normal max-w-2xl">
            Complete el siguiente formulario con los detalles técnicos del problema. La información precisa nos ayuda a resolver los incidentes más rápido.
          </p>
        </div>

        <FormularioIncidente usuarios={usuarios} />
      </div>
    </div>
  );
}