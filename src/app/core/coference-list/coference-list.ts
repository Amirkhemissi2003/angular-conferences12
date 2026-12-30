import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference.service';
import { Card } from '../card/card';
import { Favorite } from '../favorite/favorite';

@Component({
  selector: 'app-coference-list',
  imports: [FormsModule, RouterLink, Card, Favorite],
  templateUrl: './coference-list.html',
  styleUrl: './coference-list.css',
})
export class CoferenceList implements OnInit {
  // Ch3 : injection du service avec inject() (au lieu du constructeur)
  private readonly service = inject(ConferenceService);

  title = 'Liste des conférences';

  // On lit l'état directement depuis le service (signals)
  readonly confList = this.service.conferences;
  readonly favoritesListe = this.service.favorites;
  readonly loading = this.service.loading;
  readonly error = this.service.error;

  // Two-way binding [(ngModel)] avec un signal
  readonly searchItem = signal('');

  // Liste filtrée : recalculée automatiquement quand confList ou searchItem change
  readonly filteredList = computed(() =>
    this.confList().filter(c =>
      c.titre.toLowerCase().includes(this.searchItem().toLowerCase()))
  );

  // Hook : chargement des données au démarrage du composant
  ngOnInit(): void {
    this.service.loadAll();
  }

  addToFavorites(conf: Conference): void {
    if (!this.service.addToFavorites(conf)) {
      alert('Cette conférence est déjà dans vos favoris !');
    }
  }

  // Reçoit la conférence envoyée par la carte (output like)
  onLike(conf: Conference): void {
    this.service.like(conf);
  }
}
