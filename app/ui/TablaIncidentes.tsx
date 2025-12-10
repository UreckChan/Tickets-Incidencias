"use client";

import EstadoBadge from "./EstadoBadge";
import PrioridadBadge from "./PrioridadBadge";
import { actualizarEstadoIncidente, eliminarIncidente } from "../lib/actions";
import { useState } from "react";
import { toast } from "sonner";
import Link from "next/link";


// Función para obtener el estilo del icono según la prioridad
const getIconStyle = (prioridad: string) => {
  switch (prioridad) {
    case "Alta":
      return {
        bg: "bg-red-500/10 dark:bg-red-500/20",
        text: "text-red-600 dark:text-red-400",
        icon: "database"
      };
    case "Media":
      return {
        bg: "bg-yellow-500/10 dark:bg-yellow-500/20",
        text: "text-yellow-600 dark:text-yellow-400",
        icon: "warning"
      };
    case "Baja":
      return {
        bg: "bg-green-500/10 dark:bg-green-500/20",
        text: "text-green-600 dark:text-green-400",
        icon: "check_circle"
      };
    default:
      return {
        bg: "bg-primary/10 dark:bg-primary/20",
        text: "text-primary",
        icon: "description"
      };
  }
};

export default function TablaIncidentes({ incidentes }: { incidentes: any[] }) {

  return (
    <div className="w-full overflow-hidden rounded-xl border border-gray-200 dark:border-[#3b4354] bg-white dark:bg-[#111318] shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1200px] border-collapse">
          <thead>
            <tr className="bg-gray-50 dark:bg-[#1c1f27] border-b border-gray-200 dark:border-[#3b4354]">
              <th className="px-4 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">ID</th>
              <th className="px-4 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Título</th>
              <th className="px-4 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Descripción</th>
              <th className="px-4 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Prioridad</th>
              <th className="px-4 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Estado</th>
              <th className="px-4 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Fecha Creación</th>
              <th className="px-4 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Hora Creación</th>
              <th className="px-4 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Hora Resolución</th>
              <th className="px-4 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Usuario</th>
              <th className="px-4 py-4 text-right text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200 dark:divide-[#3b4354]">
            {incidentes.map((i) => (
              <tr
                key={i.id}
                className="hover:bg-gray-50 dark:hover:bg-[#1c1f27]/50 transition-colors group"
              >
                {/* ID */}
                <td className="px-4 py-4 whitespace-nowrap">
                  <span className="text-xs font-mono text-gray-500 dark:text-gray-400">
                    #{i.id.slice(0, 8)}
                  </span>
                </td>

                {/* TÍTULO */}
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <div className={`${getIconStyle(i.prioridad).bg} p-2 rounded-lg ${getIconStyle(i.prioridad).text}`}>
                      <span className="material-symbols-outlined text-[20px]">
                        {getIconStyle(i.prioridad).icon}
                      </span>
                    </div>
                    <span className="text-sm font-semibold text-gray-900 dark:text-white max-w-[200px] truncate">
                      {i.titulo}
                    </span>
                  </div>
                </td>

                {/* DESCRIPCIÓN */}
                <td className="px-4 py-4">
                  <span className="text-sm text-gray-600 dark:text-gray-300 max-w-[250px] line-clamp-2">
                    {i.descripcion}
                  </span>
                </td>

                {/* PRIORIDAD */}
                <td className="px-4 py-4 whitespace-nowrap">
                  <PrioridadBadge prioridad={i.prioridad} />
                </td>

                {/* ESTADO */}
                <td className="px-4 py-4 whitespace-nowrap">
                  {i.estado === "Cerrado" ? (
                    <EstadoBadge estado={i.estado} />
                  ) : (
                    <div className="relative w-25">
                      <select 
                        name="estado"
                        className="block w-full rounded-md border-0 py-1.5 pl-3 pr-8 text-gray-900 
                                ring-1 ring-inset ring-gray-300 placeholder:text-gray-400
                                focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm
                                dark:bg-[#282e39] dark:text-white dark:ring-gray-600
                                appearance-none cursor-pointer"
                        defaultValue={i.estado}
                        onChange={async (e) => {
                          const nuevoEstado = e.target.value;
                          try {
                            await actualizarEstadoIncidente(i.id, nuevoEstado);
                            toast.success(`Estado actualizado a: ${nuevoEstado}`);
                          } catch (error) {
                            toast.error("Error al actualizar el estado");
                            console.error(error);
                          }
                        }}
                      >
                        <option value="Abierto">Abierto</option>
                        <option value="En progreso">En Progreso</option>
                        <option value="Resuelto">Resuelto</option>
                        <option value="Cerrado">Cerrado</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500 dark:text-gray-400">
                        <span className="material-symbols-outlined text-[16px]">expand_more</span>
                      </div>
                    </div>
                  )}
                </td>

                {/* FECHA CREACIÓN */}
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-[#9da6b9]">
                  {i.fecha_creacion ? new Date(i.fecha_creacion).toLocaleDateString('es-ES', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric'
                  }) : '-'} 
                </td>

                {/* HORA CREACIÓN */}
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-[#9da6b9]">
                  {i.hora_creacion ? i.hora_creacion.slice(0, 8) : '-'} hrs
                </td>

                {/* HORA RESOLUCIÓN */}
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-[#9da6b9]">
                  {i.hora_resolucion ? (
                    <span className="text-green-600 dark:text-green-400">{i.hora_resolucion.slice(0, 8)}</span>
                  ) : (
                    <span className="text-gray-400">Pendiente</span>
                  )}
                </td>

                {/* USUARIO */}
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-[#9da6b9]">
                  {i.usuario_id ? (
                    <span className="font-mono text-xs">{i.usuario_id.slice(0, 8)}</span>
                  ) : (
                    <span className="text-gray-400">Sin asignar</span>
                  )}
                </td>

                {/* ACCIONES */}
                <td className="px-4 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex items-center justify-end gap-2">
                    <Link 
                      href={`/editar-incidente/${i.id}`}
                      className="p-2 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                      title="Editar incidente"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        edit
                      </span>
                    </Link>
                    <button 
                      className="p-2 text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                      title="Eliminar incidente"
                      onClick={async () => {
                        if (confirm('¿Estás seguro de que deseas eliminar este incidente? Esta acción no se puede deshacer.')) {
                          try {
                            const result = await eliminarIncidente(i.id);
                            if (result.ok) {
                              toast.success("Incidente eliminado correctamente");
                            } else {
                              toast.error(result.error || "Error al eliminar el incidente");
                            }
                          } catch (error) {
                            toast.error("Error al eliminar el incidente");
                            console.error(error);
                          }
                        }
                      }}
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        delete
                      </span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
