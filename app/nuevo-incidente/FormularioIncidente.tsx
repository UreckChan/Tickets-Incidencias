"use client";

import Link from "next/link";
import { crearIncidente } from "../lib/crearIncidente";
import { useActionState, useEffect } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const initialState = { error: undefined, success: false };

type Usuario = {
  id: string;
  nombre: string;
  email: string;
};

export default function FormularioIncidente({ usuarios }: { usuarios: Usuario[] }) {
  const [state, formAction] = useActionState(crearIncidente, initialState);
  const router = useRouter();

  // 🔥 Validación antes de enviar
  const handleBeforeSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget;

    // Limpiar espacios en blanco
    const titulo = form.titulo.value.trim();
    const descripcion = form.descripcion.value.trim();
    const prioridad = form.prioridad.value;
    const usuario_id = form.usuario_id.value;

    // Validaciones
    if (!titulo || titulo.length < 5) {
      e.preventDefault();
      toast.error("El título debe tener al menos 5 caracteres");
      return;
    }

    if (titulo.length > 100) {
      e.preventDefault();
      toast.error("El título no puede exceder 100 caracteres");
      return;
    }

    if (!descripcion || descripcion.length < 10) {
      e.preventDefault();
      toast.error("La descripción debe tener al menos 10 caracteres");
      return;
    }

    if (!prioridad) {
      e.preventDefault();
      toast.error("Por favor seleccione una prioridad");
      return;
    }

    if (!usuario_id) {
      e.preventDefault();
      toast.error("Por favor asigne el incidente a un usuario");
      return;
    }

    // Si todas las validaciones pasan, actualizar valores y permitir envío
    form.titulo.value = titulo;
    form.descripcion.value = descripcion;

    toast.info("Enviando incidente...", { duration: 1000 });
  };

  // 🔥 Después del server action
  useEffect(() => {
    if (state?.success) {
      toast.success("✅ Incidente registrado correctamente!");
      // Redirigir después de un breve delay
      setTimeout(() => {
        router.push("/incidencias");
      }, 1000);
    }

    if (state?.error) {
      toast.error(state.error);
    }
  }, [state, router]);

  return (
    <>
      {/* Error Alert */}
      {state?.error && (
        <div className="mb-6 p-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 flex items-center gap-3 animate-fade-in">
          <span className="material-symbols-outlined text-red-600 dark:text-red-400">error</span>
          <p className="text-red-800 dark:text-red-300 text-sm font-medium">{state.error}</p>
        </div>
      )}

      {/* Form Card */}
      <form 
        action={formAction}
        onSubmit={handleBeforeSubmit}
        className="flex flex-col gap-6 p-6 rounded-xl bg-white dark:bg-[#151a25] shadow-sm border border-gray-200 dark:border-[#282e39]"
      >
        {/* Title Field */}
        <div className="flex flex-col gap-2">
          <label className="text-slate-900 dark:text-white text-base font-medium leading-normal" htmlFor="titulo">Título del Incidente</label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-[#9da6b9]">edit_document</span>
            <input 
              name="titulo"
              required
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-[#3b4354] bg-white dark:bg-[#1c1f27] focus:border-primary h-12 pl-12 placeholder:text-slate-400 dark:placeholder:text-[#9da6b9] p-3 text-base font-normal leading-normal transition-all" 
              id="titulo" 
              placeholder="Ej. Error 500 en el servicio de autenticación"
            />
          </div>
        </div>

        {/* Description Field */}
        <div className="flex flex-col gap-2">
          <label className="text-slate-900 dark:text-white text-base font-medium leading-normal" htmlFor="descripcion">Descripción Detallada</label>
          <textarea 
            name="descripcion"
            required
            className="form-textarea flex w-full min-w-0 flex-1 resize-y overflow-hidden rounded-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-[#3b4354] bg-white dark:bg-[#1c1f27] focus:border-primary min-h-[160px] placeholder:text-slate-400 dark:placeholder:text-[#9da6b9] p-4 text-base font-normal leading-normal transition-all" 
            id="descripcion" 
            placeholder="Describa los pasos para reproducir el error, logs relevantes o cualquier contexto adicional..."
          ></textarea>
        </div>

        {/* Three Column Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Priority Field */}
          <div className="flex flex-col gap-2">
            <label className="text-slate-900 dark:text-white text-base font-medium leading-normal" htmlFor="prioridad">Prioridad</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">expand_more</span>
              <select 
                name="prioridad"
                required
                className="form-select flex w-full min-w-0 flex-1 appearance-none rounded-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-[#3b4354] bg-white dark:bg-[#1c1f27] focus:border-primary h-12 px-4 text-base font-normal leading-normal transition-all cursor-pointer" 
                id="prioridad"
                defaultValue=""
              >
                <option disabled value="">Seleccionar</option>
                <option value="low">🟢 Baja</option>
                <option value="medium">🟡 Media</option>
                <option value="high">🔴 Alta</option>
              </select>
            </div>
          </div>

          {/* Usuario Asignado */}
          <div className="flex flex-col gap-2">
            <label className="text-slate-900 dark:text-white text-base font-medium leading-normal" htmlFor="usuario_id">Asignar a</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">expand_more</span>
              <select 
                name="usuario_id"
                required
                className="form-select flex w-full min-w-0 flex-1 appearance-none rounded-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-[#3b4354] bg-white dark:bg-[#1c1f27] focus:border-primary h-12 px-4 text-base font-normal leading-normal transition-all cursor-pointer" 
                id="usuario_id"
                defaultValue=""
              >
                <option disabled value="">Seleccionar usuario</option>
                {usuarios.map((usuario) => (
                  <option key={usuario.id} value={usuario.id}>
                    {usuario.nombre}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Status Field (Readonly) */}
          <div className="flex flex-col gap-2 opacity-70">
            <label className="text-slate-900 dark:text-white text-base font-medium leading-normal flex items-center gap-2" htmlFor="status">
              Estado
              <span className="text-xs font-normal text-slate-500 dark:text-slate-400">(Automático)</span>
            </label>
            <div className="relative">
              <input className="form-input flex w-full min-w-0 flex-1 rounded-lg text-slate-500 dark:text-slate-400 border border-gray-200 dark:border-[#282e39] bg-gray-100 dark:bg-[#151a25] h-12 px-4 text-base font-medium leading-normal cursor-not-allowed select-none" disabled id="status" readOnly value="Abierto"/>
              <span className="absolute right-4 top-1/2 -translate-y-1/2 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col-reverse md:flex-row items-center justify-end gap-4 mt-4 pt-6 border-t border-gray-100 dark:border-[#282e39]">
          <Link href="/" className="w-full md:w-auto px-6 py-3 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-[#282e39] font-medium text-sm transition-colors text-center">
            Cancelar
          </Link>
          <button type="submit" className="w-full md:w-auto flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-primary hover:bg-blue-600 text-white font-bold text-sm shadow-lg shadow-blue-500/20 transition-all transform hover:scale-[1.02] active:scale-[0.98]">
            <span className="material-symbols-outlined text-lg">save</span>
            Registrar Incidente
          </button>
        </div>
      </form>
    </>
  );
}
