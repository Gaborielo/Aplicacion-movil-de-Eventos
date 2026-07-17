import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonRefresher, IonRefresherContent, IonList, IonItem,
  IonLabel, IonBadge, IonSpinner, IonFab, IonFabButton, IonIcon,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { add } from 'ionicons/icons';
import { Evento } from '../../models/evento.model';
import { EventoService } from '../../services/evento.service';
import { DatabaseService } from '../../database/database.service';

addIcons({ add });

@Component({
  selector: 'app-eventos-list',
  standalone: true,
  imports: [
    CommonModule, RouterModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonRefresher, IonRefresherContent, IonList, IonItem,
    IonLabel, IonBadge, IonSpinner, IonFab, IonFabButton, IonIcon,
  ],
  templateUrl: './eventos-list.page.html',
  styleUrls: ['./eventos-list.page.scss'],
})

export class EventosListPage implements OnInit {
  eventos: Evento[] = [];
  cargando = true;

  constructor(
    private eventoService: EventoService,
    private databaseService: DatabaseService,
    private router: Router
  ) {}

  async ngOnInit(): Promise<void> {
    await this.cargarEventos();
  }

  async cargarEventos(): Promise<void> {
    this.cargando = true;
    try {
      await this.databaseService.initializeDatabase();
      await this.eventoService.seed();
      this.eventos = await this.eventoService.findAll();
    } catch (error) {
      console.error('[EventosListPage] Error cargando eventos:', error);
    } finally {
      this.cargando = false;
    }
  }

  verDetalle(evento: Evento): void {
    this.router.navigate(['/eventos', evento.id]);
  }

  async doRefresh(event: any): Promise<void> {
    await this.cargarEventos();
    event.target.complete();
  }
}
