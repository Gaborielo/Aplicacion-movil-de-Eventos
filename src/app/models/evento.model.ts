export interface Evento {
  id?: number;
  titulo: string;
  descripcion?: string;
  fecha: string; // formato 'YYYY-MM-DD'
  hora: string;  // formato 'HH:mm'
  lugar: string;
  tipo: string;  // ej: Conferencia, Taller, Seminario, Feria, Coloquio
}
