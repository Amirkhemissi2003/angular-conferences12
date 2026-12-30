import { Component, OnInit, inject, input, signal } from '@angular/core';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference.service';

/**
 * CH4 - ROUTE PARAMÉTRÉE + SIGNALS
 * URL : /conferences/:id
 * Grâce à withComponentInputBinding() (app.config.ts), le paramètre :id de l'URL
 * arrive automatiquement dans l'input() qui porte le MÊME nom : id.
 * → plus besoin d'ActivatedRoute.
 */
@Component({
  selector: 'app-conference-detail',
  imports: [DatePipe, CurrencyPipe, RouterLink],
  templateUrl: './conference-detail.html',
  styleUrl: './conference-detail.css',
})
export class ConferenceDetail implements OnInit {
  private readonly service = inject(ConferenceService);
  private readonly router = inject(Router);   // service Router : navigation par le code

  readonly id = input.required<string>();     // valeur du paramètre :id (toujours une chaîne)

  readonly conference = signal<Conference | null>(null);
  readonly error = signal<string | null>(null);

  ngOnInit(): void {
    // Ch6 : GET /conferences/:id
    this.service.getById(Number(this.id())).subscribe({
      next: conf => this.conference.set(conf),
      error: () => this.error.set(`La conférence n°${this.id()} est introuvable.`)
    });
  }

  supprimer(conf: Conference): void {
    if (confirm(`Supprimer « ${conf.titre} » ?`)) {
      // Ch6 : DELETE puis Ch4 : retour à la liste avec le service Router
      this.service.delete(conf.id).subscribe(() => this.router.navigate(['/conferences']));
    }
  }

  retour(): void {
    this.router.navigate(['/conferences']);
  }
}
