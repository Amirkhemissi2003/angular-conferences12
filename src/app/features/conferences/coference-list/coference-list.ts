import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../../models/conference';
import { Card } from '../card/card';
import { Favorite } from '../favorite/favorite';

@Component({
  selector: 'app-coference-list',
  imports: [CommonModule, FormsModule, Card,Favorite],
  templateUrl: './coference-list.html',
  styleUrl: './coference-list.css',
})
export class CoferenceList {

  // Démo signal : set() pour écrire, x() pour lire
  x = signal(1);
  constructor() {
    this.x.set(2);
    console.log(this.x()); // affiche 2 dans la console du navigateur (F12)
  }

  title: string = 'Liste des conférences';

  // texte de la recherche (two-way binding avec [(ngModel)])
  searchItem: string = '';

  // signal typé : liste des favoris
  favoritesListe = signal<Conference[]>([]);

  // signal typé : liste des conférences
  confList = signal<Conference[]>([
    { id: 1, titre: 'Angular Workshop', description: 'Découvrez les nouveautés d Angular et développez vos compétences.', date: new Date('2026-10-15'), lieu: 'Tunis', prix: 50, imageUrl: 'images/conf.png', nbPlaces: 30, category: 'Technologie', nbLikes: 0 },
    { id: 2, titre: 'Music Festival 2026', description: 'Un festival musical avec plusieurs artistes et groupes.', date: new Date('2026-10-22'), lieu: 'Sousse', prix: 80, imageUrl: 'images/conf.png', nbPlaces: 500, category: 'Musique', nbLikes: 12 },
    { id: 3, titre: 'AI & Innovation Conference', description: 'Une conférence consacrée à l’intelligence artificielle et à l’innovation.', date: new Date('2026-11-18'), lieu: 'Hammamet', prix: 100, imageUrl: 'images/conf.png', nbPlaces: 0, category: 'Technologie', nbLikes: 0 },
    { id: 4, titre: 'Startup Meetup', description: 'Une rencontre entre entrepreneurs, étudiants et professionnels.', date: new Date('2026-11-05'), lieu: 'Tunis', prix: 30, imageUrl: 'images/conf.png', nbPlaces: 0, category: 'Business', nbLikes: 0 },
  ]);

  addToFavorites(conf: Conference): void {
    if (!this.favoritesListe().includes(conf)) {
      // update() crée un NOUVEAU tableau : le signal notifie Angular et la vue se met à jour
      this.favoritesListe.update(liste => [...liste, conf]);
    } else {
      alert('Cette conférence est déjà dans vos favoris !');
    }
  }

  // reçoit l'id envoyé par la carte (output like) et ajoute un like
  onLike(id: number): void {
    this.confList.update(liste =>
      liste.map(c => c.id === id ? { ...c, nbLikes: c.nbLikes + 1 } : c)
    );
  }

  search(): Conference[] {
    return this.confList().filter(conf =>
      conf.titre.toLowerCase().includes(this.searchItem.toLowerCase())
    );
  }
}
