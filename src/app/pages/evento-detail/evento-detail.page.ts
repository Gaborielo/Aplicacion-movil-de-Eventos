import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
  IonContent,
  IonSpinner,
  IonList,
  IonItem,
  IonLabel,
  IonInput,
  IonTextarea,
  IonButton,
  AlertController,
} from '@ionic/angular/standalone';
import { Evento } from '../../models/evento.model';
import { EventoService } from '../../services/evento.service';
import { DatabaseService } from '../../database/database.service';

@Component({
  selector: 'app-evento-detail',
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
    IonSpinner,
    IonList,
    IonItem,
    IonLabel,
    IonInput,
    IonTextarea,
    IonButton,
  ],
  templateUrl: './evento-detail.page.html',
  styleUrls: ['./evento-detail.page.scss'],
})
export class EventoDetailPage implements OnInit {
  evento?: Evento;
  editando = false;
  cargando = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private eventoService: EventoService,
    private databaseService: DatabaseService,
    private alertController: AlertController
  ) {}

  async ngOnInit(): Promise<void> {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    try {
      await this.databaseService.initializeDatabase();
      this.evento = await this.eventoService.findById(id);
    } catch (error) {
      console.error('[EventoDetailPage] Error cargando el evento:', error);
    } finally {
      this.cargando = false;
    }
  }

  activarEdicion(): void {
    this.editando = true;
  }

  async guardarCambios(): Promise<void> {
    if (!this.evento) return;
    await this.eventoService.update(this.evento);
    this.editando = false;
  }

  async eliminarEvento(): Promise<void> {
    if (!this.evento?.id) return;
    const alert = await this.alertController.create({
      header: 'Eliminar evento',
      message: '¿Seguro que deseas eliminar este evento? Esta acción no se puede deshacer.',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: async () => {
            await this.eventoService.delete(this.evento!.id!);
            this.router.navigate(['/eventos']);
          },
        },
      ],
    });
    await alert.present();
  }
}
//Hola como 