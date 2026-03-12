import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PeliculasService } from '../../services/peliculas';
@Component({
  selector: 'app-detalle',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl:'./detalle.html',
  styleUrls: ['./detalle.css']
})
export class DetalleComponent implements OnInit {
  pelicula: any;
  guardada = false;

  constructor(private route: ActivatedRoute, private peliculasService: PeliculasService) {}

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.peliculasService.getDetalle(id).subscribe(res => {
      this.pelicula = res;
      this.guardada = this.peliculasService.obtenerGuardadas().some((p: any) => p.id === res.id);
    });
  }

  guardar() {
    this.peliculasService.guardarPelicula(this.pelicula);
    this.guardada = true;
  }
}