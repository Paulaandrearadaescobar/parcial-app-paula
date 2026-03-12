import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class PeliculasService {
  private apiKey = '9f34f77b304464606a2b87ef1a8971eb';
  private baseUrl = 'https://api.themoviedb.org/3';

  constructor(private http: HttpClient) {}

  getComedia() {
    return this.http.get<any>(`${this.baseUrl}/discover/movie?api_key=${this.apiKey}&with_genres=35&language=es-ES`);
  }

  getTerror() {
    return this.http.get<any>(`${this.baseUrl}/discover/movie?api_key=${this.apiKey}&with_genres=27&language=es-ES`);
  }

  getDetalle(id: number) {
    return this.http.get<any>(`${this.baseUrl}/movie/${id}?api_key=${this.apiKey}&language=es-ES`);
  }

  guardarPelicula(pelicula: any) {
    const guardadas = this.obtenerGuardadas();
    if (!guardadas.find((p: any) => p.id === pelicula.id)) {
      guardadas.push(pelicula);
      localStorage.setItem('mis-peliculas', JSON.stringify(guardadas));
    }
  }

  obtenerGuardadas(): any[] {
    const data = localStorage.getItem('mis-peliculas');
    return data ? JSON.parse(data) : [];
  }

  eliminarPelicula(id: number) {
    const guardadas = this.obtenerGuardadas().filter((p: any) => p.id !== id);
    localStorage.setItem('mis-peliculas', JSON.stringify(guardadas));
  }
}