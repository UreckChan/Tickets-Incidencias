"use server";

import postgres from "postgres";
import { revalidatePath } from "next/cache";

const sql = postgres(process.env.POSTGRES_URL!, { ssl: "require" });

export async function actualizarEstadoIncidente(id: string, nuevoEstado: string) {
  const ahora = new Date().toISOString().split("T")[1].slice(0, 8); // HH:mm:ss

  // Si el incidente pasa a "Cerrado", guardamos hora_resolucion
  if (nuevoEstado === "Cerrado") {
    await sql`
      UPDATE incidentes
      SET estado = ${nuevoEstado},
          hora_resolucion = ${ahora}
      WHERE id = ${id}
    `;
  } else {
    // Si cambia a otro estado, NO se borra hora_resolucion
    await sql`
      UPDATE incidentes
      SET estado = ${nuevoEstado}
      WHERE id = ${id}
    `;
  }

  // Revalidar las páginas que muestran incidentes
  revalidatePath("/");
  revalidatePath("/incidencias");
  revalidatePath("/historial");

  return { ok: true };
}

export async function actualizarIncidente(prevState: any, formData: FormData) {
  const id = formData.get("id") as string;
  const titulo = formData.get("titulo") as string;
  const descripcion = formData.get("descripcion") as string;
  const prioridadForm = formData.get("prioridad") as string;
  const usuario_id = formData.get("usuario_id") as string;

  // Validaciones
  if (!titulo || titulo.trim().length < 5) {
    return { error: "El título debe tener al menos 5 caracteres" };
  }

  if (!descripcion || descripcion.trim().length < 10) {
    return { error: "La descripción debe tener al menos 10 caracteres" };
  }

  if (!usuario_id || usuario_id.trim() === "") {
    return { error: "⚠️ Debe asignar el incidente a un usuario" };
  }

  // Mapear prioridad
  const prioridadMap: { [key: string]: string } = {
    low: "Baja",
    medium: "Media",
    high: "Alta",
  };

  const prioridad = prioridadMap[prioridadForm] || "Media";

  try {
    await sql`
      UPDATE incidentes
      SET titulo = ${titulo.trim()},
          descripcion = ${descripcion.trim()},
          prioridad = ${prioridad},
          usuario_id = ${usuario_id}
      WHERE id = ${id}
    `;

    revalidatePath("/");
    revalidatePath("/incidencias");
    revalidatePath("/historial");

    return { success: true };
  } catch (error) {
    console.error("Error al actualizar incidente:", error);
    return { error: "Error al actualizar el incidente" };
  }
}

export async function eliminarIncidente(id: string) {
  try {
    await sql`
      DELETE FROM incidentes
      WHERE id = ${id}
    `;

    revalidatePath("/");
    revalidatePath("/incidencias");
    revalidatePath("/historial");

    return { ok: true };
  } catch (error) {
    console.error("Error al eliminar incidente:", error);
    return { ok: false, error: "Error al eliminar el incidente" };
  }
}
