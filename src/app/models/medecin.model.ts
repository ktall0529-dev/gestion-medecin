export interface Medecin {
  id: number;
  matricule: string;
  nom: string;
  prenom: string;
  sexe: 'Masculin' | 'Féminin';
  specialite: string;
  telephone: string;
  email: string;
  experience: number;
  disponibilite: boolean;
}