import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PollutionService } from '../../services/pollution.service';
import { Pollution } from '../../models/pollution.model';

@Component({
  selector: 'app-pollution-list',
  templateUrl: './pollution-list.component.html',
  styleUrls: ['./pollution-list.component.css']
})
export class PollutionListComponent implements OnInit {
  pollutions: Pollution[] = [];
  loading: boolean = false;
  error: string = '';

  constructor(
    private pollutionService: PollutionService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadPollutions();
  }

  /**
   * Charger toutes les pollutions
   */
  loadPollutions(): void {
    this.loading = true;
    this.error = '';

    this.pollutionService.getAllPollutions().subscribe({
      next: (data) => {
        this.pollutions = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des pollutions:', error);
        this.error = 'Erreur lors du chargement des pollutions';
        this.loading = false;
      }
    });
  }

  /**
   * Supprimer une pollution
   */
  deletePollution(id: number | undefined): void {
    if (!id) return;

    if (confirm('Êtes-vous sûr de vouloir supprimer cette pollution ?')) {
      this.pollutionService.deletePollution(id).subscribe({
        next: () => {
          this.pollutions = this.pollutions.filter(p => p.id !== id);
          console.log('Pollution supprimée avec succès');
        },
        error: (error) => {
          console.error('Erreur lors de la suppression:', error);
          alert('Erreur lors de la suppression de la pollution');
        }
      });
    }
  }

  /**
   * Modifier une pollution
   */
  editPollution(id: number | undefined): void {
    if (!id) return;
    this.router.navigate(['/pollutions/edit', id]);
  }

  /**
   * Obtenir la classe CSS selon le statut
   */
  getStatusClass(statut: string | undefined): string {
    switch(statut) {
      case 'signalée': return 'status-signaled';
      case 'en cours': return 'status-progress';
      case 'résolue': return 'status-resolved';
      default: return '';
    }
  }
}
