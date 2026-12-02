import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () =>
      import('../../core/coference-list/coference-list').then((m) => m.CoferenceList) },
];
