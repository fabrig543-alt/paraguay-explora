import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonSearchbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonSpinner,
  IonText,
  IonBadge,
  IonModal,
  IonButton
} from '@ionic/angular';

import { Destinos, Destino } from '../services/destinos';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonSearchbar,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonSpinner,
    IonText,
    IonBadge,
    IonModal,
    IonButton
  ],
})
export class Tab1Page implements OnInit {

  // Lista completa de destinos
  destinos: Destino[] = [];

  // Lista de destinos filtrados
  destinosFiltrados: Destino[] = [];

  // Identificadores de destinos favoritos
  favoritosIds: number[] = [];

  // Clave utilizada para guardar favoritos en el navegador
  private readonly claveFavoritos = 'paraguay-explora-favoritos';

  // Estado de carga
  cargando = true;

  // Mensaje de error
  error = '';

  // Control de la ventana de detalles
  detalleAbierto = false;

  // Destino seleccionado
  destinoSeleccionado: Destino | null = null;

  // Fotografías de la galería actual
  imagenesGaleria: string[] = [];

  // Índice de la fotografía seleccionada
  indiceImagen = 0;

  // Color principal de la ficha seleccionada
  colorDestino = '#168B62';

  constructor(
    private destinosService: Destinos,
    private changeDetector: ChangeDetectorRef
  ) {}

  // Se ejecuta al iniciar la página
  ngOnInit(): void {
    this.cargarFavoritos();
    this.cargarDestinos();
  }

  // Recupera los favoritos guardados
  cargarFavoritos(): void {
    try {
      const guardados = localStorage.getItem(this.claveFavoritos);
      this.favoritosIds = guardados ? JSON.parse(guardados) : [];
    } catch (error) {
      console.error('Error al recuperar favoritos:', error);
      this.favoritosIds = [];
    }
  }

  // Guarda los favoritos en el almacenamiento local
  guardarFavoritos(): void {
    localStorage.setItem(
      this.claveFavoritos,
      JSON.stringify(this.favoritosIds)
    );
  }

  // Comprueba si un destino está marcado como favorito
  esFavorito(destino: Destino): boolean {
    return this.favoritosIds.includes(destino.id);
  }

  // Agrega o quita un destino de favoritos
  alternarFavorito(destino: Destino): void {
    if (this.esFavorito(destino)) {
      this.favoritosIds = this.favoritosIds.filter(
        id => id !== destino.id
      );
    } else {
      this.favoritosIds = [...this.favoritosIds, destino.id];
    }

    this.guardarFavoritos();
    this.changeDetector.markForCheck();
  }

  // Obtiene los destinos desde el JSON
  cargarDestinos(): void {
    this.cargando = true;
    this.error = '';

    this.destinosService.getDestinos().subscribe({
      next: (datos) => {
        this.destinos = datos;
        this.destinosFiltrados = datos;
        this.cargando = false;

        this.changeDetector.markForCheck();
      },

      error: (error) => {
        console.error('Error al cargar destinos:', error);

        this.error = 'No se pudieron cargar los destinos. Intentá nuevamente.';
        this.cargando = false;

        this.changeDetector.markForCheck();
      }
    });
  }

  // Busca por nombre, departamento, ciudad o categoría
  buscarDestino(event: CustomEvent): void {
    const valor = String(event.detail?.value || '').toLowerCase().trim();

    this.destinosFiltrados = this.destinos.filter((destino) =>
      destino.nombre.toLowerCase().includes(valor) ||
      destino.departamento.toLowerCase().includes(valor) ||
      destino.ciudad.toLowerCase().includes(valor) ||
      destino.categoria.toLowerCase().includes(valor)
    );
  }

  // Devuelve un color personalizado para cada destino
  obtenerColor(destino: Destino): string {
    const colores: Record<number, string> = {
      1: '#168B62',
      2: '#B66A42',
      3: '#278BC5',
      4: '#71834A',
      5: '#168B62',
      6: '#278BC5',
      7: '#A66C36',
      8: '#367C9B',
      9: '#20A6A6',
      10: '#C69A54',
      11: '#28734B',
      12: '#477B52',
      13: '#247A50',
      14: '#8C7654',
      15: '#21865B',
      16: '#347A9B',
      17: '#527B50',
      18: '#B58A43',
      19: '#286B48',
      20: '#3479B9'
    };

    return colores[destino.id] || '#168B62';
  }

  // Abre la ficha turística del destino seleccionado
  abrirDetalle(destino: Destino): void {
    this.destinoSeleccionado = destino;
    this.indiceImagen = 0;
    this.colorDestino = this.obtenerColor(destino);

    this.imagenesGaleria =
      destino.galeria && destino.galeria.length > 0
        ? destino.galeria
        : [destino.imagen];

    this.detalleAbierto = true;
    this.changeDetector.markForCheck();
  }

  // Avanza a la siguiente fotografía
  siguienteImagen(): void {
    if (this.imagenesGaleria.length <= 1) {
      return;
    }

    this.indiceImagen =
      (this.indiceImagen + 1) % this.imagenesGaleria.length;
  }

  // Regresa a la fotografía anterior
  anteriorImagen(): void {
    if (this.imagenesGaleria.length <= 1) {
      return;
    }

    this.indiceImagen =
      (this.indiceImagen - 1 + this.imagenesGaleria.length) %
      this.imagenesGaleria.length;
  }

  // Selecciona una fotografía desde los indicadores
  seleccionarImagen(indice: number): void {
    if (indice >= 0 && indice < this.imagenesGaleria.length) {
      this.indiceImagen = indice;
    }
  }

  // Cierra la ficha turística
  cerrarDetalle(): void {
    this.detalleAbierto = false;
    this.destinoSeleccionado = null;
    this.imagenesGaleria = [];
    this.indiceImagen = 0;
  }
}