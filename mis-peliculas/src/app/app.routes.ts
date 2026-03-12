import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { DetalleComponent } from './pages/detalle/detalle';
import { MisGuardadasComponent } from './pages/mis-guardadas/mis-guardadas';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'detalle/:id', component: DetalleComponent },
  { path: 'guardadas', component: MisGuardadasComponent }
];