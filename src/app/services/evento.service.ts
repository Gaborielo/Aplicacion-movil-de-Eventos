import { Injectable } from '@angular/core';
import { DatabaseService } from '../database/database.service';
import { Evento } from '../models/evento.model';

@Injectable({ providedIn: 'root' })
export class EventoService {
  constructor(private databaseService: DatabaseService) {}

  /** Crea un nuevo evento y devuelve el id generado. */
  async create(evento: Evento): Promise<number> {
    const db = this.databaseService.getConnection();
    const sql = `INSERT INTO eventos (titulo, descripcion, fecha, hora, lugar, tipo)
                 VALUES (?, ?, ?, ?, ?, ?);`;
    const values = [
      evento.titulo,
      evento.descripcion ?? null,
      evento.fecha,
      evento.hora,
      evento.lugar,
      evento.tipo,
    ];
    const result = await db.run(sql, values);
    return result.changes?.lastId ?? -1;
  }

  /** Devuelve todos los eventos ordenados por fecha y hora. */
  async findAll(): Promise<Evento[]> {
    const db = this.databaseService.getConnection();
    const result = await db.query('SELECT * FROM eventos ORDER BY fecha ASC, hora ASC;');
    return (result.values as Evento[]) ?? [];
  }

  /** Busca un evento por su id. */
  async findById(id: number): Promise<Evento | undefined> {
    const db = this.databaseService.getConnection();
    const result = await db.query('SELECT * FROM eventos WHERE id = ?;', [id]);
    return (result.values as Evento[])?.[0];
  }

  /** Actualiza un evento existente. */
  async update(evento: Evento): Promise<void> {
    if (!evento.id) {
      throw new Error('El evento necesita un id para poder actualizarse.');
    }
    const db = this.databaseService.getConnection();
    const sql = `UPDATE eventos
                 SET titulo = ?, descripcion = ?, fecha = ?, hora = ?, lugar = ?, tipo = ?
                 WHERE id = ?;`;
    const values = [
      evento.titulo,
      evento.descripcion ?? null,
      evento.fecha,
      evento.hora,
      evento.lugar,
      evento.tipo,
      evento.id,
    ];
    await db.run(sql, values);
  }

  /** Elimina un evento por id. */
  async delete(id: number): Promise<void> {
    const db = this.databaseService.getConnection();
    await db.run('DELETE FROM eventos WHERE id = ?;', [id]);
  }

  /**
   * Inserta datos semilla solo si la tabla está vacía,
   * para no duplicar registros en cada arranque de la app.
   */
  async seed(): Promise<void> {
    const existentes = await this.findAll();
    if (existentes.length > 0) {
      return;
    }

    const eventosSemilla: Evento[] = [
      {
        titulo: 'Conferencia de Inteligencia Artificial',
        descripcion: 'Charla sobre tendencias de IA aplicadas a la educación.',
        fecha: '2026-08-05',
        hora: '09:00',
        lugar: 'Auditorio Principal',
        tipo: 'Conferencia',
      },
      {
        titulo: 'Taller de Robótica Educativa',
        descripcion: 'Taller práctico de armado de robots básicos.',
        fecha: '2026-08-12',
        hora: '14:00',
        lugar: 'Laboratorio de Ingeniería',
        tipo: 'Taller',
      },
      {
        titulo: 'Seminario de Investigación Científica',
        descripcion: 'Presentación de proyectos de investigación estudiantil.',
        fecha: '2026-08-20',
        hora: '10:30',
        lugar: 'Sala de Conferencias B',
        tipo: 'Seminario',
      },
      {
        titulo: 'Feria de Emprendimiento Universitario',
        descripcion: 'Exposición de proyectos de emprendimiento de estudiantes.',
        fecha: '2026-09-02',
        hora: '08:00',
        lugar: 'Patio Central',
        tipo: 'Feria',
      },
      {
        titulo: 'Coloquio de Egresados',
        descripcion: 'Encuentro con egresados destacados de la universidad.',
        fecha: '2026-09-15',
        hora: '16:00',
        lugar: 'Auditorio Principal',
        tipo: 'Coloquio',
      },
    ];

    for (const evento of eventosSemilla) {
      await this.create(evento);
    }
  }
}
