// app/api/seed/route.ts
import postgres from 'postgres';
import 'dotenv/config';

// Datos iniciales (puedes editar o quitar)
const incidentes = [
  {
    titulo: 'Error en login',
    descripcion: 'Los usuarios no pueden iniciar sesión',
    prioridad: 'Alta',
    estado: 'Abierto',
  },
  {
    titulo: 'Pantalla en blanco',
    descripcion: 'La vista de dashboard no carga',
    prioridad: 'Media',
    estado: 'En progreso',
  },
];

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

// OPCIONAL: tabla usuarios
async function seedUsuarios() {
  await sql`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`;

  await sql`
    CREATE TABLE IF NOT EXISTS usuarios (
      id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
      nombre VARCHAR(255) NOT NULL,
      email TEXT NOT NULL UNIQUE
    );
  `;

  const dummyUsers = [
    { nombre: 'Admin', email: 'admin@example.com' },
    { nombre: 'Soporte', email: 'soporte@example.com' },
  ];

  return Promise.all(
    dummyUsers.map(
      (u) => sql`
        INSERT INTO usuarios (nombre, email)
        VALUES (${u.nombre}, ${u.email})
        ON CONFLICT (email) DO NOTHING;
      `,
    ),
  );
}

// Tabla principal: incidentes
async function seedIncidentes() {
  await sql`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`;

  await sql`
    CREATE TABLE IF NOT EXISTS incidentes (
      id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
      titulo VARCHAR(255) NOT NULL,
      descripcion TEXT NOT NULL,
      prioridad VARCHAR(20) NOT NULL CHECK (prioridad IN ('Baja','Media','Alta')),
      estado VARCHAR(20) NOT NULL DEFAULT 'Abierto'
        CHECK (estado IN ('Abierto','En progreso','Cerrado')),

      -- NUEVOS CAMPOS
      fecha_creacion DATE DEFAULT CURRENT_DATE,
      hora_creacion TIME DEFAULT CURRENT_TIME,
      hora_resolucion TIME DEFAULT NULL,

      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

      usuario_id UUID REFERENCES usuarios(id)
    );
  `;

  return Promise.all(
    incidentes.map(
      (item) => sql`
        INSERT INTO incidentes (titulo, descripcion, prioridad, estado)
        VALUES (${item.titulo}, ${item.descripcion}, ${item.prioridad}, ${item.estado})
        ON CONFLICT DO NOTHING;
      `,
    ),
  );
}

export async function GET() {
  try {
    await sql.begin(async (sql) => {
      await seedUsuarios();
      await seedIncidentes();
    });

    return Response.json({ message: 'Base de datos creada y datos insertados correctamente.' });
  } catch (error) {
    console.error(error);
    return Response.json({ error }, { status: 500 });
  }
}
