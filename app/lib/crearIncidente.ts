"use server";

import postgres from "postgres";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

const sql = postgres(process.env.POSTGRES_URL!, { ssl: "require" });

export type FormState = {
  error?: string;
  success?: boolean;
};

export async function crearIncidente(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const titulo = formData.get("titulo")?.toString();
  const descripcion = formData.get("descripcion")?.toString();
  const prioridad = formData.get("prioridad")?.toString();
  const usuario_id = formData.get("usuario_id")?.toString();

  // Validaciones
  if (!titulo || titulo.trim() === "" || titulo.length === 0) {
    return { error: "⚠️ El título es obligatorio" };
  }

  if (!descripcion || descripcion.trim() === "" || descripcion.length === 0 ) {
    return { error: "⚠️ La descripción es obligatoria" };
  }

  if (!prioridad || !["low", "medium", "high"].includes(prioridad)) {
    return { error: "⚠️ Por favor seleccione una prioridad válida" };
  }

  if (!usuario_id || usuario_id.trim() === "") {
    return { error: "⚠️ Debe asignar el incidente a un usuario" };
  }

  // Mapear prioridad del formulario a la base de datos
  const prioridadDB = prioridad === "low" ? "Baja" : prioridad === "medium" ? "Media" : "Alta";

  try {
    await sql`
      INSERT INTO incidentes (titulo, descripcion, prioridad, estado, usuario_id)
      VALUES (${titulo}, ${descripcion}, ${prioridadDB}, 'Abierto', ${usuario_id || null})
    `;

    // Revalidar cache de las páginas que muestran incidentes
    revalidatePath("/");
    revalidatePath("/incidencias");
    revalidatePath("/historial");
    
    // Retornar éxito para que el cliente maneje la redirección
    return { success: true };
  } catch (error) {
    console.error("Error al crear incidente:", error);
    return { error: "❌ Error al guardar el incidente. Por favor intente nuevamente." };
  }
}
