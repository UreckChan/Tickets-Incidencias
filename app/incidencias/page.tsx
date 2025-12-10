import { obtenerIncidentes } from "../lib/incidentes";
import TablaIncidentes from "../ui/TablaIncidentes";

export default async function IncidentesPage() {
  const todosIncidentes = await obtenerIncidentes();
  
  // Filtrar incidentes que no estén cerrados
  const incidentes = todosIncidentes.filter(incidente => incidente.estado !== "Cerrado");

  // Contar incidentes abiertos (Abierto o En progreso)
  const abiertos = incidentes.filter(i => i.estado === "Abierto" || i.estado === "En progreso").length;
  
  // Contar incidentes críticos (Prioridad Alta)
  const criticos = incidentes.filter(i => i.prioridad === "Alta").length;

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display text-gray-900 dark:text-white overflow-x-hidden">
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8">

        {/* Título */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-black">Lista de Incidentes</h1>
            <p className="text-gray-500 dark:text-[#9da6b9]">
              Gestione y monitoree los tickets de soporte técnico en tiempo real.
            </p>
          </div>

          <div className="flex gap-4">
            <div className="bg-white dark:bg-[#1c1f27] px-4 py-2 rounded-lg border shadow-sm">
              <span className="text-xs text-gray-500 dark:text-gray-400 uppercase">Abiertos</span>
              <div className="text-2xl font-bold">{abiertos}</div>
            </div>

            <div className="bg-white dark:bg-[#1c1f27] px-4 py-2 rounded-lg border shadow-sm">
              <span className="text-xs text-gray-500 dark:text-gray-400 uppercase">Críticos</span>
              <div className="text-2xl font-bold text-red-500">{criticos}</div>
            </div>
          </div>
        </div>

        {/* Tabla */}
        <TablaIncidentes incidentes={incidentes} />

      </main>
    </div>
  );
}
