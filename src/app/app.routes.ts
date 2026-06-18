import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { MedecinFormComponent } from './components/medecin-form/medecin-form.component';
import { MedecinListComponent } from './components/medecin-list/medecin-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'accueil', pathMatch: 'full' },
  { path: 'accueil', component: HomeComponent },
  { path: 'ajouter', component: MedecinFormComponent },
  { path: 'medecins', component: MedecinListComponent },
  { path: '**', redirectTo: 'accueil' }
];