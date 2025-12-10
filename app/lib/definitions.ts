// Tipos de prioridad válidos
export type Prioridad = "Baja" | "Media" | "Alta";

// Tipos de estado válidos
export type EstadoIncidente = "Abierto" | "En progreso" | "Cerrado";

// Usuario (opcional si luego consumes tabla usuarios)
export interface Usuario {
  id: string;
  nombre: string;
  email: string;
}

// Estructura completa de un incidente (tal como viene de la BD)
export interface Incidente {
  id: string;
  titulo: string;
  descripcion: string;
  prioridad: Prioridad;
  estado: EstadoIncidente;

  fecha_creacion: string | null;     // DATE → string
  hora_creacion: string | null;      // TIME → string
  hora_resolucion: string | null;    // TIME → string

  created_at: string;                // TIMESTAMP
  usuario_id: string | null;         // UUID opcional
}

// Para crear un incidente (POST)
export interface NuevoIncidente {
  titulo: string;
  descripcion: string;
  prioridad: Prioridad;
  estado?: EstadoIncidente;
  usuario_id?: string | null;
}

// Para actualizar estado (PUT)
export interface ActualizarEstado {
  id: string;
  estado: EstadoIncidente;
}
