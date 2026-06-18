import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="home-container">
      <h2>Bienvenue sur l'application Clinique TALL</h2>
      <p>Système de gestion automatisé du personnel médical.</p>
      
      <div class="menu-cards">
        <div class="card" routerLink="/ajouter">
          <h3>Enregistrement</h3>
          <p>Ajouter un nouveau médecin et configurer ses informations professionnelles.</p>
          <span class="btn-link">Ouvrir le formulaire →</span>
        </div>

        <div class="card" routerLink="/medecins">
          <h3>Liste des Médecins</h3>
          <p>Consulter la liste, vérifier les spécialités et le statut de disponibilité.</p>
          <span class="btn-link">Voir le tableau →</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .home-container { text-align: center; padding: 40px 20px; background: white; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); }
    h2 { color: #2c3e50; font-size: 26px; margin-bottom: 10px; }
    p { color: #7f8c8d; font-size: 15px; margin-bottom: 35px; }
    .menu-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; max-width: 800px; margin: 0 auto; }
    .card { background: #fff5f7; padding: 25px; border-radius: 6px; border: 1px solid #ffd1dc; cursor: pointer; transition: all 0.2s; text-align: left; }
    .card:hover { transform: translateY(-3px); box-shadow: 0 4px 12px rgba(255,105,180,0.15); border-color: #ff69b4; }
    .card h3 { color: #ff1493; margin-top: 0; }
    .card p { color: #555; font-size: 14px; margin-bottom: 15px; min-height: 40px; }
    .btn-link { color: #ff69b4; font-weight: bold; font-size: 14px; }
    .btn-link:hover { color: #ff1493; }
  `]
})
export class HomeComponent {}