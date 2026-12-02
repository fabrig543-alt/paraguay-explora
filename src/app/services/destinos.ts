
// Importamos Injectable para registrar el servicio en Angular
import { Injectable } from '@angular/core';

// Importamos HttpClient para obtener los datos del JSON
import { HttpClient } from '@angular/common/http';

// Importamos Observable para manejar la respuesta
import { Observable } from 'rxjs';

// Importamos la configuración del entorno
import { environment } from '../../environments/environment';

// Definimos la estructura de cada destino turístico
export interface Destino {
  id: number;
  nombre: string;
  departamento: string;
  ciudad: string;
  categoria: string;
  descripcion: string;
  imagen: string;

  // Contiene las cuatro fotografías de cada destino
  galeria: string[];
}

@Injectable({
  providedIn: 'root',
})
export class Destinos {

  // Inyectamos HttpClient para realizar solicitudes HTTP
  constructor(private http: HttpClient) {}

  // Obtenemos los destinos desde el archivo JSON
  getDestinos(): Observable<Destino[]> {
    return this.http.get<Destino[]>(environment.destinosUrl);
  }
}
