import { Routes } from '@angular/router';

// Routes ENFANTS (child routes) de /conferences, chargées en lazy loading depuis app.routes.ts
// ⚠️ 'add' doit être AVANT ':id', sinon "add" serait pris pour un id
export const routes: Routes = [
  { path: '', loadComponent: () =>
      import('../../core/coference-list/coference-list').then((m) => m.CoferenceList) },        // /conferences
  { path: 'add', loadComponent: () =>
      import('../../core/add-conference/add-conference').then((m) => m.AddConference) },        // /conferences/add
  { path: ':id', loadComponent: () =>
      import('../../core/conference-detail/conference-detail').then((m) => m.ConferenceDetail) }, // /conferences/3
];
