import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatosPersonales } from '../../models/DatosPersonales';
import { PortfolioService } from '../../services/portfolio-service';

@Component({
  selector: 'app-home',
  imports: [CommonModule,RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent implements OnInit {
  datosPersonales: DatosPersonales | null = null; 
  cargando = true; 
  error: string | null = null;
  
  private portfolioService = inject(PortfolioService);
  constructor() { }
  ngOnInit() {
      this.portfolioService.getDatosPersonales().subscribe({
        next: (data) => {
          this.datosPersonales = data;
          this.cargando = false;
        },
        error: (err) => {
          console.error('Error al obtener datos personales:', err);
          this.error = 'No se pudieron cargar los datos de inicio.';
          this.cargando = false;
        }
      });
  }
}