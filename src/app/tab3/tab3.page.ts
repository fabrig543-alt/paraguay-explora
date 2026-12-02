
import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonText
} from '@ionic/angular';

import { Destinos, Destino } from '../services/destinos';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton,
    IonText
  ],
})
export class Tab3Page {

  // Lista de destinos favoritos
  favoritos: Destino[] = [];

  // Identificadores de favoritos
  favoritosIds: number[] = [];

  // Clave compartida con Tab 1
  private readonly claveFavoritos = 'paraguay-explora-favoritos';

  // Estado de carga
  cargando = true;

  // Mensaje de error
  error = '';

  constructor(
    private destinosService: Destinos,
    private changeDetector: ChangeDetectorRef
  ) {}

  // Se ejecuta cada vez que ingresamos al Tab 3
  ionViewWillEnter(): void {
    this.cargarFavoritos();
  }

  // Recupera y muestra los destinos favoritos
  cargarFavoritos(): void {
    this.cargando = true;
    this.error = '';

    // Recuperar los identificadores guardados
    try {
      const guardados = localStorage.getItem(this.claveFavoritos);
      const datosGuardados = guardados ? JSON.parse(guardados) : [];

      this.favoritosIds = Array.isArray(datosGuardados)
        ? datosGuardados
        : [];

    } catch (error) {
      console.error('Error al recuperar favoritos:', error);
      this.favoritosIds = [];
    }

    // Obtener los destinos desde el servicio
    this.destinosService.getDestinos().subscribe({
      next: (datos) => {

        // Filtrar solamente los destinos favoritos
        this.favoritos = datos.filter(destino =>
          this.favoritosIds.includes(destino.id)
        );

        // Finalizar la carga
        this.cargando = false;

        // Actualizar la pantalla
        this.changeDetector.markForCheck();
      },

      error: (error) => {
        console.error('Error al cargar favoritos:', error);

        this.error = 'No se pudieron cargar tus favoritos. Intentá nuevamente.';
        this.cargando = false;

        // Actualizar la pantalla después del error
        this.changeDetector.markForCheck();
      }
    });
  }

  // Quitar un destino de favoritos
  quitarFavorito(destino: Destino): void {

    this.favoritosIds = this.favoritosIds.filter(
      id => id !== destino.id
    );

    // Guardar los cambios
    localStorage.setItem(
      this.claveFavoritos,
      JSON.stringify(this.favoritosIds)
    );

    // Actualizar la lista visible
    this.favoritos = this.favoritos.filter(
      favorito => favorito.id !== destino.id
    );

    this.changeDetector.markForCheck();
  }
}
