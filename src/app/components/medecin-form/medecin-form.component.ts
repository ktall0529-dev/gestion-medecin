import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MedecinService } from '../../services/medecin.service';

@Component({
  selector: 'app-medecin-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="form-container">
      <h2>Enregistrement d'un Médecin</h2>
      
      <form [formGroup]="medecinForm" (ngSubmit)="onSubmit()">
        <div class="grid-form">
          
          <div>
            <label>Matricule *</label>
            <input type="text" formControlName="matricule">
            <span class="error-text" *ngIf="isInvalid('matricule')">Le matricule est obligatoire.</span>
          </div>

          <div>
            <label>Nom *</label>
            <input type="text" formControlName="nom">
            <span class="error-text" *ngIf="isInvalid('nom')">Le nom est obligatoire.</span>
          </div>

          <div>
            <label>Prénom *</label>
            <input type="text" formControlName="prenom">
            <span class="error-text" *ngIf="isInvalid('prenom')">Le prénom est obligatoire.</span>
          </div>

          <div>
            <label>Sexe *</label>
            <select formControlName="sexe">
              <option value="">-- Sélectionner --</option>
              <option value="Masculin">Masculin</option>
              <option value="Féminin">Féminin</option>
            </select>
            <span class="error-text" *ngIf="isInvalid('sexe')">Le sexe est obligatoire.</span>
          </div>

          <div>
            <label>Spécialité *</label>
            <input type="text" formControlName="specialite">
            <span class="error-text" *ngIf="isInvalid('specialite')">La spécialité est obligatoire.</span>
          </div>

          <div>
            <label>Téléphone *</label>
            <input type="text" formControlName="telephone">
            <span class="error-text" *ngIf="isInvalid('telephone')">Le téléphone est obligatoire.</span>
          </div>

          <div>
            <label>Email *</label>
            <input type="email" formControlName="email">
            <span class="error-text" *ngIf="medecinForm.get('email')?.touched && medecinForm.get('email')?.errors?.['required']">L'email est obligatoire.</span>
            <span class="error-text" *ngIf="medecinForm.get('email')?.touched && medecinForm.get('email')?.errors?.['email']">L'adresse email doit être valide.</span>
          </div>

          <div>
            <label>Années d'expérience *</label>
            <input type="number" formControlName="experience">
            <span class="error-text" *ngIf="medecinForm.get('experience')?.touched && medecinForm.get('experience')?.errors?.['required']">L'expérience est obligatoire.</span>
            <span class="error-text" *ngIf="medecinForm.get('experience')?.errors?.['min']">L'expérience doit être >= 0.</span>
          </div>

          <div>
            <label>Disponibilité *</label>
            <select formControlName="disponibilite">
              <option [ngValue]="true">Disponible</option>
              <option [ngValue]="false">Non disponible</option>
            </select>
          </div>

        </div>

        <button type="submit" [disabled]="medecinForm.invalid">Enregistrer le médecin</button>
      </form>
    </div>
  `,
  styles: [`
    .form-container { background: #fff; padding: 25px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
    h2 { color: #2c3e50; border-bottom: 2px solid #ff69b4; padding-bottom: 8px; margin-top: 0; margin-bottom: 20px; }
    .grid-form { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
    label { display: block; font-weight: bold; margin-bottom: 5px; font-size: 13px; color: #34495e; }
    input, select { width: 100%; padding: 10px; border: 1px solid #ffcbdb; border-radius: 4px; box-sizing: border-box; background-color: #fffafb; }
    input:focus, select:focus { border-color: #ff69b4; outline: none; background-color: #fff; }
    .error-text { color: #e74c3c; font-size: 11px; display: block; margin-top: 2px; }
    button { margin-top: 20px; padding: 10px 20px; background: linear-gradient(135deg, #ff69b4, #ff1493); color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; transition: opacity 0.2s; }
    button:hover:not(:disabled) { opacity: 0.9; }
    button:disabled { background: #e0d0d5; color: #9f8f94; cursor: not-allowed; }
  `]
})
export class MedecinFormComponent {
  medecinForm: FormGroup;

  constructor(private fb: FormBuilder, private medecinService: MedecinService, private router: Router) {
    this.medecinForm = this.fb.group({
      matricule: ['', Validators.required],
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      sexe: ['', Validators.required],
      specialite: ['', Validators.required],
      telephone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      experience: [0, [Validators.required, Validators.min(0)]],
      disponibilite: [true, Validators.required]
    });
  }

  isInvalid(controlName: string): boolean {
    const control = this.medecinForm.get(controlName);
    return !!(control && control.touched && control.errors?.['required']);
  }

  onSubmit(): void {
    if (this.medecinForm.valid) {
      this.medecinService.addMedecin(this.medecinForm.value);
      this.medecinForm.reset({ experience: 0, disponibilite: true });
      this.router.navigate(['/medecins']);
    }
  }
}