import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { PortfolioService } from '../../services/portfolio-service';
import { Proyecto } from '../../models/proyecto';


@Component({
  selector: 'app-mis-proyectos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mis-proyectos.html',
  styleUrl: './mis-proyectos.css'
})
export class MisProyectos implements OnInit {
  proyectos: Proyecto[] = [];
  cargando = false;
  error: string | null = null;
  
  private portfolioService = inject(PortfolioService);
  constructor() { }
  ngOnInit() {
    this.portfolioService.getProyectos().subscribe({
      next: (data) => {
        console.log(JSON.stringify(data));
        this.proyectos = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al obtener proyectos:', err);
        this.error = 'No se pudieron cargar los proyectos.';
        this.cargando = false;
      }
    });
  }
}