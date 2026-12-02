import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Conference } from '../../../models/conference';

@Component({
  selector: 'app-favorite',
  imports: [CommonModule],
  templateUrl: './favorite.html',
  styleUrl: './favorite.css',
})
export class Favorite {
  // le parent envoie une conférence favorite
  readonly favConf = input.required<Conference>();
}