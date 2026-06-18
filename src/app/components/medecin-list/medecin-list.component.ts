import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { MedecinService } from '../../services/medecin.service';
import { Medecin } from '../../models/medecin.model';

@Component({
  selector: 'app-medecin-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="list-container">
      <h2>Liste des Médecins Enregistrés</h2>
      
      <p *ngIf="listeMedecins.length === 0" class="no-data">Aucun médecin enregistré pour le moment.</p>

      <div class="table-responsive" *ngIf="listeMedecins.length > 0">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Matricule</th>
              <th>Nom</th>
              <th>Prénom</th>
              <th>Sexe</th>
              <th>Spécialité</th>
              <th>Téléphone</th>
              <th>Email</th>
              <th>Expérience</th>
              <th>Disponibilité</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let m of listeMedecins">
              <td><strong>{{ m.id }}</strong></td>
              
              <ng-container *ngIf="medecinEnEdition?.id !== m.id; else modeEdition">
                <td>{{ m.matricule }}</td>
                <td>{{ m.nom }}</td>
                <td>{{ m.prenom }}</td>
                <td>{{ m.sexe }}</td>
                <td>{{ m.specialite }}</td>
                <td>{{ m.telephone }}</td>
                <td>{{ m.email }}</td>
                <td>{{ m.experience }} ans</td>
                <td>
                  <span class="status-badge" [ngClass]="m.disponibilite ? 'disp-oui' : 'disp-non'">
                    {{ m.disponibilite ? 'Disponible' : 'Non disponible' }}
                  </span>
                </td>
                <td>
                  <button class="btn-action btn-modifier" (click)="activerEdition(m)">Modifier</button>
                </td>
              </ng-container>

              <ng-template #modeEdition>
                <td><input type="text" [(ngModel)]="medecinEnEdition!.matricule" class="input-edit"></td>
                <td><input type="text" [(ngModel)]="medecinEnEdition!.nom" class="input-edit"></td>
                <td><input type="text" [(ngModel)]="medecinEnEdition!.prenom" class="input-edit"></td>
                <td>
                  <select [(ngModel)]="medecinEnEdition!.sexe" class="input-edit">
                    <option value="Masculin">Masculin</option>
                    <option value="Féminin">Féminin</option>
                  </select>
                </td>
                <td><input type="text" [(ngModel)]="medecinEnEdition!.specialite" class="input-edit"></td>
                <td><input type="text" [(ngModel)]="medecinEnEdition!.telephone" class="input-edit"></td>
                <td><input type="email" [(ngModel)]="medecinEnEdition!.email" class="input-edit"></td>
                
                <td>
                  <input 
                    type="number" 
                    min="0" 
                    [(ngModel)]="medecinEnEdition!.experience" 
                    class="input-edit" 
                    style="width: 60px;"
                  >
                  <span *ngIf="medecinEnEdition!.experience < 0" class="error-inline">Invalide</span>
                </td>
                
                <td>
                  <select [(ngModel)]="medecinEnEdition!.disponibilite" class="input-edit">
                    <option [ngValue]="true">Disponible</option>
                    <option [ngValue]="false">Non disponible</option>
                  </select>
                </td>
                <td>
                  <button 
                    class="btn-action btn-sauvegarder" 
                    (click)="sauvegarder()" 
                    [disabled]="medecinEnEdition!.experience < 0 || !medecinEnEdition!.matricule || !medecinEnEdition!.nom || !medecinEnEdition!.prenom"
                  >Sauver</button>
                  <button class="btn-action btn-annuler" (click)="annulerEdition()">Annuler</button>
                </td>
              </ng-template>

            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .list-container { background: #fff; padding: 25px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
    h2 { color: #2c3e50; border-bottom: 2px solid #ff69b4; padding-bottom: 8px; margin-top: 0; margin-bottom: 20px; }
    .table-responsive { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; }
    th, td { border: 1px solid #ffe5ec; padding: 12px; text-align: left; font-size: 13px; }
    th { background-color: #fff0f3; color: #ff1493; font-weight: bold; }
    tr:hover { background-color: #fffbfb; }
    .status-badge { padding: 4px 8px; border-radius: 12px; font-weight: bold; font-size: 12px; }
    .disp-oui { background-color: #e6f9ed; color: #2ecc71; }
    .disp-non { background-color: #fff0f3; color: #e74c3c; }
    .no-data { color: #7f8c8d; font-style: italic; text-align: center; padding: 20px 0; }
    
    .input-edit { width: 100%; padding: 4px; border: 1px solid #ff69b4; border-radius: 4px; box-sizing: border-box; font-size: 12px; }
    .btn-action { padding: 4px 8px; border: none; border-radius: 4px; font-weight: bold; cursor: pointer; font-size: 12px; margin-right: 4px; color: white; }
    .btn-modifier { background-color: #ff69b4; }
    .btn-sauvegarder { background-color: #2ecc71; }
    .btn-sauvegarder:disabled { background-color: #e0d0d5; cursor: not-allowed; }
    .btn-annuler { background-color: #7f8c8d; }
    
    /* Style pour la petite alerte en cas d'expérience négative */
    .error-inline { color: #e74c3c; font-size: 10px; display: block; margin-top: 2px; font-weight: bold; }
  `]
})
export class MedecinListComponent implements OnInit {
  listeMedecins: Medecin[] = [];
  medecinEnEdition: Medecin | null = null;

  constructor(private medecinService: MedecinService) {}

  ngOnInit(): void {
    this.listeMedecins = this.medecinService.getMedecins();
  }

  activerEdition(medecin: Medecin): void {
    this.medecinEnEdition = { ...medecin };
  }

  annulerEdition(): void {
    this.medecinEnEdition = null;
  }

  sauvegarder(): void {
    // Double sécurité : on bloque la sauvegarde si l'expérience est négative
    if (this.medecinEnEdition && this.medecinEnEdition.experience >= 0) {
      this.medecinService.updateMedecin(this.medecinEnEdition);
      this.listeMedecins = this.medecinService.getMedecins();
      this.medecinEnEdition = null;
    }
  }
}