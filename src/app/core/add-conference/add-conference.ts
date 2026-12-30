import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { ConferenceService } from '../../services/conference.service';

/**
 * CH5 - REACTIVE FORMS
 * - Le formulaire est décrit dans le TS (FormGroup de FormControl) avec FormBuilder.
 * - Validators : règles de validation (required, minLength, min...).
 * - Dans le HTML : [formGroup]="form" et formControlName="titre" (ReactiveFormsModule).
 *
 * SIGNALS + REACTIVE FORMS
 * - valueChanges / statusChanges sont des Observables.
 * - toSignal() les transforme en signals lisibles dans le template.
 */
@Component({
  selector: 'app-add-conference',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './add-conference.html',
  styleUrl: './add-conference.css',
})
export class AddConference {
  private readonly fb = inject(FormBuilder);
  private readonly service = inject(ConferenceService);
  private readonly router = inject(Router);

  readonly categories = ['Technologie', 'Musique', 'Business', 'Sport', 'Art'];

  // FormBuilder : crée un FormGroup avec un FormControl par champ [valeur initiale, validateurs]
  readonly form = this.fb.nonNullable.group({
    titre:       ['', [Validators.required, Validators.minLength(3)]],
    description: ['', [Validators.required, Validators.minLength(10)]],
    date:        ['', Validators.required],
    lieu:        ['', Validators.required],
    prix:        [0,  [Validators.required, Validators.min(0)]],
    nbPlaces:    [10, [Validators.required, Validators.min(1)]],
    category:    ['Technologie', Validators.required],
    imageUrl:    ['images/conf.png'],
  });

  // Signals + Reactive Forms : statut (VALID / INVALID) et valeur du titre en direct
  readonly status = toSignal(this.form.statusChanges, { initialValue: this.form.status });
  readonly titreSaisi = toSignal(this.form.controls.titre.valueChanges, { initialValue: '' });

  readonly envoiEnCours = signal(false);
  readonly erreurEnvoi = signal<string | null>(null);

  // Raccourci pour le template : form.controls
  get f() {
    return this.form.controls;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();     // affiche toutes les erreurs
      return;
    }
    this.envoiEnCours.set(true);
    // getRawValue() : objet { titre, description, ... } typé
    this.service.add({ ...this.form.getRawValue(), nbLikes: 0 }).subscribe({
      next: () => this.router.navigate(['/conferences']),     // Router : retour à la liste
      error: () => {
        this.erreurEnvoi.set("L'ajout a échoué. Le backend (npm run server) est-il lancé ?");
        this.envoiEnCours.set(false);
      }
    });
  }
}
