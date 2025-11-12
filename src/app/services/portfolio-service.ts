import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { Proyecto } from '../models/proyecto';
import { DatosPersonales } from '../models/DatosPersonales';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {


  constructor(private http: HttpClient) { }
  getProyectos(): Observable<Proyecto[]> {
    return this.http.get<Proyecto[]>(environment.proyectosUrl)
      .pipe(
        catchError((error: any) => {
          console.error('Error en PortfolioService - Proyectos:', error);
          return throwError(() => new Error('No se pudo cargar la lista de proyectos.'));
        })
      );
  }

  
  getDatosPersonales(): Observable<DatosPersonales> {
    return this.http.get<DatosPersonales>(environment.datospersonalesUrl)
      .pipe(
        catchError((error: any) => {
          console.error('Error en PortfolioService - Datos Personales:', error);
          return throwError(() => new Error('No se pudieron cargar los datos personales.'));
        })
      );
  }
}