
import postgres from "postgres";
import { NextRequest } from "next/server";

const sql = postgres(process.env.POSTGRES_URL!, { ssl: "require" });

/* -------------------------------------------------------
   GET → Listar todos los incidentes
---------------------------------------------------------*/
export async function GET() {
  try {
    const data = await sql`
      SELECT 
        id, titulo, descripcion, prioridad, estado,
        fecha_creacion, hora_creacion, hora_resolucion,
        created_at, usuario_id
      FROM incidentes
      ORDER BY created_at DESC
    `;

    return Response.json({ incidentes: data });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Error al obtener incidentes" }, { status: 500 });
  }
}

/* -------------------------------------------------------
   POST → Crear incidente
---------------------------------------------------------*/
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { titulo, descripcion, prioridad, estado = "Abierto", usuario_id = null } = body;

    if (!titulo || !descripcion || !prioridad) {
      return Response.json(
        { error: "Faltan campos obligatorios" },
        { status: 400 }
      );
    }

    const result = await sql`
      INSERT INTO incidentes (
        titulo, descripcion, prioridad, estado, usuario_id
      )
      VALUES (${titulo}, ${descripcion}, ${prioridad}, ${estado}, ${usuario_id})
      RETURNING *
    `;

    return Response.json({ message: "Incidente creado", incidente: result[0] });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Error al crear incidente" }, { status: 500 });
  }
}

/* -------------------------------------------------------
   PUT → Actualizar estado del incidente
---------------------------------------------------------*/
export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, estado } = body;

    if (!id || !estado) {
      return Response.json(
        { error: "Debes enviar id y estado" },
        { status: 400 }
      );
    }

    // Si el estado cambia a Cerrado → se actualiza hora_resolucion automáticamente
    const result = await sql`
      UPDATE incidentes
      SET 
        estado = ${estado},
        hora_resolucion = CASE
          WHEN ${estado} = 'Cerrado' THEN CURRENT_TIME
          ELSE hora_resolucion
        END
      WHERE id = ${id}
      RETURNING *
    `;

    if (result.length === 0)
      return Response.json({ error: "Incidente no encontrado" }, { status: 404 });

    return Response.json({ message: "Estado actualizado", incidente: result[0] });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Error al actualizar incidente" }, { status: 500 });
  }
}

/* -------------------------------------------------------
   DELETE → Eliminar incidente (opcional)
---------------------------------------------------------*/
export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id)
      return Response.json({ error: "Debes enviar ?id=" }, { status: 400 });

    const deleted = await sql`
      DELETE FROM incidentes
      WHERE id = ${id}
      RETURNING *
    `;

    if (deleted.length === 0)
      return Response.json({ error: "Incidente no encontrado" }, { status: 404 });

    return Response.json({ message: "Incidente eliminado" });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Error al eliminar incidente" }, { status: 500 });
  }
}
