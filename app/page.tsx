import Link from "next/link";
import { obtenerIncidentes } from "./lib/incidentes";

export default async function Home() {
  const incidentes = await obtenerIncidentes();
  
  // Estadísticas
  const total = incidentes.length;
  const abiertos = incidentes.filter(i => i.estado === "Abierto").length;
  const enProgreso = incidentes.filter(i => i.estado === "En progreso").length;
  const resueltos = incidentes.filter(i => i.estado === "Cerrado").length;
  const cerrados = incidentes.filter(i => i.estado === "Cerrado").length;
  
  const alta = incidentes.filter(i => i.prioridad === "Alta" && i.estado !== "Cerrado").length;
  const media = incidentes.filter(i => i.prioridad === "Media" && i.estado !== "Cerrado").length;
  const baja = incidentes.filter(i => i.prioridad === "Baja" && i.estado !== "Cerrado").length;

  // Últimos incidentes
  const ultimos = incidentes.slice(0, 5);

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display text-gray-900 dark:text-white">
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8">
        
        {/* Hero Section */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg">
              <span className="material-symbols-outlined text-white text-3xl">dashboard</span>
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
                Dashboard de Incidentes
              </h1>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                Sistema de gestión de tickets y soporte técnico
              </p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {/* Total Incidentes */}
          <div className="bg-white dark:bg-[#1c1f27] rounded-xl p-6 border border-gray-200 dark:border-[#3b4354] shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl">
                <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-2xl">inventory_2</span>
              </div>
              <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Total</span>
            </div>
            <div className="text-3xl font-black text-gray-900 dark:text-white mb-1">{total}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Incidentes registrados</div>
          </div>

          {/* Abiertos */}
          <div className="bg-white dark:bg-[#1c1f27] rounded-xl p-6 border border-gray-200 dark:border-[#3b4354] shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-xl">
                <span className="material-symbols-outlined text-orange-600 dark:text-orange-400 text-2xl">error</span>
              </div>
              <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Abiertos</span>
            </div>
            <div className="text-3xl font-black text-gray-900 dark:text-white mb-1">{abiertos}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Pendientes de atención</div>
          </div>

          {/* En Progreso */}
          <div className="bg-white dark:bg-[#1c1f27] rounded-xl p-6 border border-gray-200 dark:border-[#3b4354] shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl">
                <span className="material-symbols-outlined text-yellow-600 dark:text-yellow-400 text-2xl">pending</span>
              </div>
              <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">En Progreso</span>
            </div>
            <div className="text-3xl font-black text-gray-900 dark:text-white mb-1">{enProgreso}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Siendo atendidos</div>
          </div>

          {/* Resueltos */}
          <div className="bg-white dark:bg-[#1c1f27] rounded-xl p-6 border border-gray-200 dark:border-[#3b4354] shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-xl">
                <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-2xl">check_circle</span>
              </div>
              <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Resueltos</span>
            </div>
            <div className="text-3xl font-black text-gray-900 dark:text-white mb-1">{resueltos}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Completados hoy</div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          
          {/* Prioridades */}
          <div className="lg:col-span-1 bg-white dark:bg-[#1c1f27] rounded-xl p-6 border border-gray-200 dark:border-[#3b4354] shadow-sm">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">flag</span>
              Por Prioridad
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-red-600 dark:text-red-400">database</span>
                  <span className="font-semibold text-gray-900 dark:text-white">Alta</span>
                </div>
                <span className="text-2xl font-black text-red-600 dark:text-red-400">{alta}</span>
              </div>

              <div className="flex items-center justify-between p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-yellow-600 dark:text-yellow-400">warning</span>
                  <span className="font-semibold text-gray-900 dark:text-white">Media</span>
                </div>
                <span className="text-2xl font-black text-yellow-600 dark:text-yellow-400">{media}</span>
              </div>

              <div className="flex items-center justify-between p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-green-600 dark:text-green-400">check_circle</span>
                  <span className="font-semibold text-gray-900 dark:text-white">Baja</span>
                </div>
                <span className="text-2xl font-black text-green-600 dark:text-green-400">{baja}</span>
              </div>
            </div>
          </div>

          {/* Últimos Incidentes */}
          <div className="lg:col-span-2 bg-white dark:bg-[#1c1f27] rounded-xl p-6 border border-gray-200 dark:border-[#3b4354] shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">schedule</span>
                Últimos Incidentes
              </h2>
              <Link href="/incidencias" className="text-sm text-primary hover:text-blue-700 font-semibold flex items-center gap-1">
                Ver todos
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>

            <div className="space-y-3">
              {ultimos.length === 0 ? (
                <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                  <span className="material-symbols-outlined text-6xl mb-3 opacity-30">inbox</span>
                  <p>No hay incidentes registrados</p>
                </div>
              ) : (
                ultimos.map((inc) => (
                  <div key={inc.id} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-[#151a25] rounded-lg hover:bg-gray-100 dark:hover:bg-[#1a1f2b] transition-colors">
                    <div className={`p-2 rounded-lg ${
                      inc.prioridad === "Alta" ? "bg-red-100 dark:bg-red-900/30" :
                      inc.prioridad === "Media" ? "bg-yellow-100 dark:bg-yellow-900/30" :
                      "bg-green-100 dark:bg-green-900/30"
                    }`}>
                      <span className={`material-symbols-outlined text-xl ${
                        inc.prioridad === "Alta" ? "text-red-600 dark:text-red-400" :
                        inc.prioridad === "Media" ? "text-yellow-600 dark:text-yellow-400" :
                        "text-green-600 dark:text-green-400"
                      }`}>
                        {inc.prioridad === "Alta" ? "database" : inc.prioridad === "Media" ? "warning" : "check_circle"}
                      </span>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 dark:text-white truncate">{inc.titulo}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{inc.descripcion}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        inc.estado === "Abierto" ? "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400" :
                        inc.estado === "En progreso" ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" :
                        inc.estado === "Resuelto" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" :
                        "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400"
                      }`}>
                        {inc.estado}
                      </span>
                      
                      <Link href={`/editar-incidente/${inc.id}`} className="p-2 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors">
                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                      </Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/nuevo-incidente" className="group bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-xl">
                <span className="material-symbols-outlined text-3xl">add_circle</span>
              </div>
              <div>
                <h3 className="text-lg font-bold">Nuevo Incidente</h3>
                <p className="text-blue-100 text-sm">Registrar un nuevo ticket</p>
              </div>
            </div>
          </Link>

          <Link href="/incidencias" className="group bg-white dark:bg-[#1c1f27] hover:bg-gray-50 dark:hover:bg-[#232936] border border-gray-200 dark:border-[#3b4354] rounded-xl p-6 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl">
                <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-3xl">list</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Ver Incidencias</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Gestionar todos los tickets</p>
              </div>
            </div>
          </Link>

          <Link href="/historial" className="group bg-white dark:bg-[#1c1f27] hover:bg-gray-50 dark:hover:bg-[#232936] border border-gray-200 dark:border-[#3b4354] rounded-xl p-6 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gray-100 dark:bg-gray-900/30 rounded-xl">
                <span className="material-symbols-outlined text-gray-600 dark:text-gray-400 text-3xl">history</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Historial</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Revisar casos cerrados</p>
              </div>
            </div>
          </Link>
        </div>

      </main>
    </div>
  );
}
