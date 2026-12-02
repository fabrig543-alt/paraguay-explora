
import { Component, EnvironmentInjector, inject } from '@angular/core';

import {
  IonTabs,
  IonTabBar,
  IonTabButton,
  IonIcon,
  IonLabel
} from '@ionic/angular';

// Importamos el registro de iconos de Ionic
import { addIcons } from 'ionicons';

// Importamos los tres iconos de navegación
import {
  mapOutline,
  compassOutline,
  heartOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss'],
  imports: [
    IonTabs,
    IonTabBar,
    IonTabButton,
    IonIcon,
    IonLabel
  ],
})
export class TabsPage {

  // Inyectamos el entorno de Angular
  public environmentInjector = inject(EnvironmentInjector);

  constructor() {

    // Registramos los iconos que utiliza la navegación
    addIcons({
      'map-outline': mapOutline,
      'compass-outline': compassOutline,
      'heart-outline': heartOutline
    });

  }
}
