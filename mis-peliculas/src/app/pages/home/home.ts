import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PeliculasService } from '../../services/peliculas';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit {
  comedia: any[] = [];
  terror: any[] = [];

  constructor(private peliculasService: PeliculasService) {}

  ngOnInit() {
    this.peliculasService.getComedia().subscribe(res => this.comedia = res.results);
    this.peliculasService.getTerror().subscribe(res => this.terror = res.results);
  }
}