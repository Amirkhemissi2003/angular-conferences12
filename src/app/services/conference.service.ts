import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, catchError, finalize, throwError } from 'rxjs';
import { Conference } from '../models/conference';

/**
 * CH3 - SERVICE + INJECTION DE DÉPENDANCES
 * - @Injectable({ providedIn: 'root' }) : UNE seule instance (singleton) partagée par toute l'application.
 * - Les composants ne créent pas le service avec "new" : ils le demandent avec inject(ConferenceService).
 * - Le service centralise les DONNÉES et la LOGIQUE MÉTIER (Model dans MVVM).
 *
 * CH6 - HTTPCLIENT + SIGNALS
 * - HttpClient (injecté avec inject()) envoie les requêtes HTTP vers le backend json-server.
 * - Chaque méthode HTTP renvoie un Observable : rien ne part tant qu'on n'a pas fait .subscribe().
 * - L'état de la requête (données, chargement, erreur) est stocké dans des signals,
 *   que les templates lisent directement : conferences(), loading(), error().
 */
@Injectable({ providedIn: 'root' })
export class ConferenceService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/conferences';

  // ---- État partagé (signals privés en écriture, exposés en lecture seule) ----
  private readonly _conferences = signal<Conference[]>([]);
  readonly conferences = this._conferences.asReadonly();

  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  // Favoris : partagés entre toutes les pages grâce au service (singleton)
  readonly favorites = signal<Conference[]>([]);

  // Valeur dérivée : recalculée automatiquement
  readonly nbConferences = computed(() => this._conferences().length);

  // ---------------------------- GET (liste) ----------------------------
  loadAll(): void {
    this.loading.set(true);
    this.error.set(null);
    this.http.get<Conference[]>(this.apiUrl).pipe(
      tap(list => this._conferences.set(list)),          // effet de bord : on range la réponse dans le signal
      catchError(err => {                                // en cas d'erreur (backend arrêté, 404...)
        this.error.set('Impossible de charger les conférences. Lancez le backend : npm run server');
        return throwError(() => err);
      }),
      finalize(() => this.loading.set(false))            // exécuté à la fin, succès OU erreur
    ).subscribe({ error: () => {} });
  }

  // ---------------------------- GET (une seule) ----------------------------
  getById(id: number): Observable<Conference> {
    return this.http.get<Conference>(`${this.apiUrl}/${id}`);
  }

  // ---------------------------- POST (ajout) ----------------------------
  add(conf: Omit<Conference, 'id'>): Observable<Conference> {
    return this.http.post<Conference>(this.apiUrl, conf).pipe(
      tap(created => this._conferences.update(list => [...list, created]))
    );
  }

  // ---------------------------- PATCH (modification partielle) ----------------------------
  like(conf: Conference): void {
    this.http.patch<Conference>(`${this.apiUrl}/${conf.id}`, { nbLikes: conf.nbLikes + 1 }).pipe(
      tap(updated => this._conferences.update(list =>
        list.map(c => c.id === updated.id ? updated : c)))
    ).subscribe();
  }

  // ---------------------------- DELETE (suppression) ----------------------------
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        this._conferences.update(list => list.filter(c => c.id !== id));
        this.favorites.update(list => list.filter(c => c.id !== id));
      })
    );
  }

  // ---------------------------- Favoris (logique locale) ----------------------------
  addToFavorites(conf: Conference): boolean {
    if (this.favorites().some(f => f.id === conf.id)) {
      return false;                                       // déjà présente
    }
    this.favorites.update(list => [...list, conf]);
    return true;
  }
}
