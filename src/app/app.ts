import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule],
  template: `
    <div class="app-layout">
      <nav class="navbar">
        <div class="logo" routerLink="/accueil">Clinique TALL</div>
        <ul class="nav-links">
          <li><a routerLink="/accueil" routerLinkActive="active-page">Accueil</a></li>
          <li><a routerLink="/ajouter" routerLinkActive="active-page">Enregistrement</a></li>
          <li><a routerLink="/medecins" routerLinkActive="active-page">Liste Médecins</a></li>
        </ul>
      </nav>

      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    /* Le fond gris global "#f4f6f9" reste inchangé */
    .app-layout { font-family: 'Segoe UI', system-ui, sans-serif; background: #f4f6f9; min-height: 100vh; }
    
    /* Navbar stylisée avec un dégradé Rose Bonbon -> Rose Clair */
    .navbar { display: flex; justify-content: space-between; align-items: center; background: linear-gradient(135deg, #ff1493, #ff69b4); padding: 15px 40px; color: white; box-shadow: 0 2px 8px rgba(255,20,147,0.25); }
    .logo { font-size: 20px; font-weight: bold; cursor: pointer; color: white; text-shadow: 1px 1px 2px rgba(0,0,0,0.1); }
    .nav-links { list-style: none; display: flex; gap: 15px; margin: 0; padding: 0; }
    .nav-links a { color: #fff0f3; text-decoration: none; font-weight: 500; padding: 8px 14px; border-radius: 20px; transition: all 0.2s; }
    .nav-links a:hover { color: white; background: rgba(255, 255, 255, 0.15); }
    
    /* Bouton actif mis en valeur avec un fond blanc translucide */
    .active-page { color: #ff1493 !important; background: white !important; font-weight: bold; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
    .main-content { max-width: 1100px; margin: 30px auto; padding: 0 20px; }
  `]
})
export class App {}