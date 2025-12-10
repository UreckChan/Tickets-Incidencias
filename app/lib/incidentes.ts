"use server";

import postgres from "postgres";
import { Usuario } from "./definitions";

const sql = postgres(process.env.POSTGRES_URL!, { ssl: "require" });

export async function obtenerIncidentes() {
  const data = await sql`
    SELECT id, titulo, descripcion, prioridad, estado,
      fecha_creacion, hora_creacion, hora_resolucion,
      created_at, usuario_id
    FROM incidentes
    ORDER BY created_at DESC
  `;

  return data;
}

export async function obtenerIncidentePorId(id: string) {
  const data = await sql`
    SELECT id, titulo, descripcion, prioridad, estado,
      fecha_creacion, hora_creacion, hora_resolucion,
      created_at, usuario_id
    FROM incidentes
    WHERE id = ${id}
  `;
    return data[0];
}

export async function obtenerUsuarios(): Promise<Usuario[]> {
  const data = await sql<Usuario[]>`
    SELECT id, nombre, email
    FROM usuarios
    ORDER BY nombre ASC
  `;
  return data;
}