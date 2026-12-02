
import { bootstrapApplication } from '@angular/platform-browser';
import {
  RouteReuseStrategy,
  provideRouter,
  withComponentInputBinding,
  withPreloading,
  PreloadAllModules,
} from '@angular/router';

// Importamos la configuración de Ionic
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular';

// Importamos HttpClient para permitir el consumo de archivos JSON
import { provideHttpClient } from '@angular/common/http';

// Importamos el componente principal y las rutas de la aplicación
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';

// Iniciamos la aplicación y registramos sus proveedores
bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules), withComponentInputBinding()),

    // Habilitamos las solicitudes HTTP en toda la aplicación
    provideHttpClient(),
  ],
});
