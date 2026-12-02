
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonChip,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonSpinner,
  IonText
} from '@ionic/angular';

// Importamos el servicio y la estructura de los destinos
import { Destinos, Destino } from '../services/destinos';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonChip,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonSpinner,
    IonText
  ],
})
export class Tab2Page implements OnInit {

  // Lista de todos los destinos
  destinos: Destino[] = [];

  // Categorías disponibles y ordenadas
  categorias: string[] = [
    'Naturaleza',
    'Historia',
    'Aventura',
    'Ciudades',
    'Cultura'
  ];

  // Destinos que corresponden a la categoría seleccionada
  destinosFiltrados: Destino[] = [];

  // Categoría seleccionada inicialmente
  categoriaSeleccionada = 'Todas';

  // Estado de carga
  cargando = true;

  // Mensaje de error
  error = '';

  // Inyectamos el servicio y ChangeDetectorRef
  constructor(
    private destinosService: Destinos,
    private changeDetector: ChangeDetectorRef
  ) {}

  // Cargamos los datos al iniciar la página
  ngOnInit(): void {
    this.cargarDestinos();
  }

  // Obtenemos los destinos desde el archivo JSON
  cargarDestinos(): void {
    this.cargando = true;
    this.error = '';

    this.destinosService.getDestinos().subscribe({
      next: (datos) => {
        this.destinos = datos;

        // Mostramos inicialmente todos los destinos
        this.filtrarPorCategoria('Todas');

        this.cargando = false;
        this.changeDetector.markForCheck();
      },

      error: (error) => {
        console.error('Error al cargar las categorías:', error);

        this.error = 'No se pudieron cargar las categorías. Intentá nuevamente.';
        this.cargando = false;

        this.changeDetector.markForCheck();
      }
    });
  }

  // Filtramos los destinos según la categoría seleccionada
  filtrarPorCategoria(categoria: string): void {
    this.categoriaSeleccionada = categoria;

    if (categoria === 'Todas') {
      this.destinosFiltrados = this.destinos;
      return;
    }

    this.destinosFiltrados = this.destinos.filter(
      (destino) => destino.categoria === categoria
    );
  }

  // Contamos cuántos destinos pertenecen a cada categoría
  obtenerCantidad(categoria: string): number {
    return this.destinos.filter(
      (destino) => destino.categoria === categoria
    ).length;
  }

  // Obtenemos un color para cada categoría
  obtenerColor(categoria: string): string {
    const colores: { [key: string]: string } = {
      'Naturaleza': '#168B62',
      'Historia': '#B66A42',
      'Aventura': '#278BC5',
      'Ciudades': '#8C7654',
      'Cultura': '#A66C36'
    };

    return colores[categoria] || '#168B62';
  }
}
