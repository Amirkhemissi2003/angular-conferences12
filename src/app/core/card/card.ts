import { Component, input, output } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Conference } from '../../models/conference';

@Component({
  selector: 'app-card',
  imports: [DatePipe, UpperCasePipe, RouterLink],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  // INPUT : le parent ENVOIE une conférence à la carte (Parent → Enfant)
  readonly conf = input.required<Conference>();
  // INPUT optionnel avec valeur par défaut
  readonly buttonLabel = input<string>('Add to Favorites');

  // OUTPUT : la carte PRÉVIENT le parent (Enfant → Parent)
  readonly addFavorite = output<Conference>();
  readonly like = output<Conference>();

  onAddFavorite(): void {
    this.addFavorite.emit(this.conf());   // le parent reçoit la conférence dans $event
  }

  onLike(): void {
    this.like.emit(this.conf());
  }
}
