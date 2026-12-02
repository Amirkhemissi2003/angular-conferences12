import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Conference } from '../../../models/conference';

@Component({
  selector: 'app-card',
  imports: [CommonModule],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  // INPUT : le parent ENVOIE une conférence à la carte (Parent → Enfant)
  // required : le parent est obligé de la fournir
  readonly conf = input.required<Conference>();

  // INPUT optionnel avec valeur par défaut
  readonly buttonLabel = input<string>('Add to Favorites');

  // OUTPUT : la carte PRÉVIENT le parent qu'on a cliqué (Enfant → Parent)
  readonly addFavorite = output<Conference>();
  readonly like = output<number>();

  onAddFavorite(): void {
    // emit() envoie la donnée au parent, qui la reçoit dans $event
    this.addFavorite.emit(this.conf());
  }

  onLike(): void {
    this.like.emit(this.conf().id);
  }
}
