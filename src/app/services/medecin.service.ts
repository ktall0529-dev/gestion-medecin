import { Injectable } from '@angular/core';
import { Medecin } from '../models/medecin.model';

@Injectable({
  providedIn: 'root'
})
export class MedecinService {
  private medecins: Medecin[] = [];
  private currentId = 1;

  constructor() {}

  getMedecins(): Medecin[] {
    return this.medecins;
  }

  addMedecin(medecin: Omit<Medecin, 'id'>): void {
    const newMedecin: Medecin = { ...medecin, id: this.currentId++ };
    this.medecins.push(newMedecin);
  }

  // --- CODE CONCERNÉ : AJOUT DE LA MISE À JOUR ---
  updateMedecin(updatedMedecin: Medecin): void {
    const index = this.medecins.findIndex(m => m.id === updatedMedecin.id);
    if (index !== -1) {
      this.medecins[index] = updatedMedecin;
    }
  }
}