import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PeliculasService } from '../../services/peliculas';
@Component({
  selector: 'app-mis-guardadas',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './mis-guardadas.html',
  styleUrls: ['./mis-guardadas.css']
})
export class MisGuardadasComponent implements OnInit {
  guardadas: any[] = [];

  constructor(private peliculasService: PeliculasService) {}

  ngOnInit() {
    this.guardadas = this.peliculasService.obtenerGuardadas();
  }

  eliminar(id: number) {
    this.peliculasService.eliminarPelicula(id);
    this.guardadas = this.peliculasService.obtenerGuardadas();
  }
}