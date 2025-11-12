import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { DatosPersonales } from '../../models/DatosPersonales';
import { PortfolioService } from '../../services/portfolio-service';

@Component({
  selector: 'app-sobre-mi',
  imports: [CommonModule],
  templateUrl: './sobre-mi.html',
  styleUrl: './sobre-mi.css',
})
export class SobreMi implements OnInit {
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
          this.error = 'No se pudieron cargar los datos personales.';
          this.cargando = false;
        }
      });
  }
}
