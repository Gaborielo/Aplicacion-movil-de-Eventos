import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonInput,
  IonTextarea,
  IonButton,
} from '@ionic/angular/standalone';
import { Evento } from '../../models/evento.model';
import { EventoService } from '../../services/evento.service';
import { DatabaseService } from '../../database/database.service';

@Component({
  selector: 'app-evento-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonInput,
    IonTextarea,
    IonButton,
  ],
  templateUrl: './evento-form.page.html',
  styleUrls: ['./evento-form.page.scss'],
})
export class EventoFormPage {
  evento: Evento = { titulo: '', descripcion: '', fecha: '', hora: '', lugar: '', tipo: '' };
  guardando = false;

  constructor(
    private eventoService: EventoService,
    private databaseService: DatabaseService,
    private router: Router
  ) {}

  get formValido(): boolean {
    return !!(
      this.evento.titulo &&
      this.evento.fecha &&
      this.evento.hora &&
      this.evento.lugar &&
      this.evento.tipo
    );
  }

  async guardar(): Promise<void> {
    if (!this.formValido) return;
    this.guardando = true;
    try {
      await this.databaseService.initializeDatabase();
      await this.eventoService.create(this.evento);
      this.router.navigate(['/eventos']);
    } catch (error) {
      console.error('[EventoFormPage] Error registrando el evento:', error);
    } finally {
      this.guardando = false;
    }
  }
}